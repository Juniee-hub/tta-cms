'use client';

import LoadingDialog from '@/components/common/form/Loading';
import DEXT5Editor from '@/components/Dext5EditorWrapper';
import axios from '@/lib/axios';
import { uniqId } from '@/lib/functions';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Modal, Select } from 'antd';
import React, { useMemo, useRef, useState } from 'react';
import ControlFileInput, { FileItem } from '@/components/new_cms/common/form/ControlFileInput';
import Input from '@/components/new_cms/common/form/Input';

import TitleCell from '@/components/new_cms/bpt/table/tableB/TitleCell';
import MailRecipientSection, { MailRecipient } from './MailRecipientSection';
import Button from '@/components/new_cms/common/form/Button';

interface Props {
    onGoBack: () => void;
    handleReject?: () => Promise<void>;
}

export interface FormData {
    mailSender: string;
    mailRecipient: { list: MailRecipient[]; confirmed: MailRecipient[]; isChecked: boolean };
    titleCategory: string; // 템플릿 id 또는 ''(직접 입력)
    titleText: string;
    content: string;
    file: FileItem[] | null;
}

// 백엔드 템플릿 스키마에 맞게 필드명(body 등) 조정
type MailTemplate = {
    id: string;
    name: string;
    body?: string; // HTML 본문 (필드명이 다르면 여기와 아래 접근부 수정)
};

export default function EmailModal({ onGoBack, handleReject }: Props) {
    const [messageApi, contextHolder] = message.useMessage();
    const editorMailContentsRef = useRef(`dext5-editor_mail-contents${uniqId()}`);
    const queryClient = useQueryClient();

    const [formData, setFormData] = useState<FormData>({
        mailSender: 'admin@tta.or.kr',
        mailRecipient: { list: [], confirmed: [], isChecked: false },
        titleCategory: '', // '' = 직접 입력
        titleText: '',
        content: '',
        file: [{ id: 1, file: null }],
    });

    // 템플릿 목록 조회
    const { data: templateData, isLoading } = useQuery({
        queryKey: ['mail', 'template'],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/mail/templates`;
            const params: Record<string, string | number> = {
                page: 1,
                limit: 9999,
                siteCode: 1000000322,
            };
            const { data } = await axios.get(apiUrl, { params });
            // data.result.templates 가 템플릿 배열이라고 가정
            return (data?.result?.templates ?? []) as MailTemplate[];
        },
        initialData: () => {
            // 최초엔 "직접입력"만
            const init: MailTemplate[] = [{ id: '', name: '직접입력', body: '' }];
            return init;
        },
        select: (data) => {
            // 항상 맨 앞에 "직접입력" 붙이기
            const hasDirect = data.some((t) => t.id === '');
            return (hasDirect ? data : [{ id: '', name: '직접입력', body: '' }, ...data]) as MailTemplate[];
        },
    });

    // 템플릿을 id로 빠르게 찾기 위한 맵
    const templates = (templateData ?? []) as MailTemplate[];
    const templatesById = useMemo(() => {
        const map = new Map<string, MailTemplate>();
        templates.forEach((t) => map.set(String(t.id), t));
        return map;
    }, [templates]);

    const onChangeFormData = <T extends keyof FormData>(key: T, value: FormData[T]) => {
        setFormData((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onReset = () => {
        setFormData({
            mailSender: 'admin@tta.or.kr',
            mailRecipient: { list: [], confirmed: [], isChecked: false },
            titleCategory: '',
            titleText: '',
            content: '',
            file: [{ id: 1, file: null }],
        });
        // 에디터 본문도 초기화
        setEditorBody('');
    };

    // DEXT5 본문을 안전하게 세팅하는 헬퍼 (로딩/DOM 준비 재시도)
    const setEditorBody = React.useCallback((html: string) => {
        const editorId = editorMailContentsRef.current;
        let tries = 0;
        const max = 15; // 약 4.5초
        const tick = 300;

        const trySet = () => {
            const DEXT5 = (window as any).DEXT5;
            const ready = !!DEXT5?.SetBodyValue && !!document.getElementById(editorId);
            if (ready) {
                try {
                    DEXT5.SetBodyValue(html ?? '', editorId);
                    return true;
                } catch (e) {
                    console.warn('DEXT5.SetBodyValue 실패:', e);
                }
            }
            return false;
        };

        if (trySet()) return;

        const iv = setInterval(() => {
            tries++;
            if (trySet() || tries >= max) clearInterval(iv);
        }, tick);
    }, []);

    // 템플릿 선택 시: 본문을 에디터에 주입하고 필요시 제목 동기화
    const handleTemplateSelect = (val: string) => {
        onChangeFormData('titleCategory', val);

        // 직접 입력(빈 값) 선택 시 본문/제목 초기화
        if (!val) {
            setEditorBody('');
            // onChangeFormData('titleText', ''); // 필요하면 주석 해제
            return;
        }

        const tpl = templatesById.get(String(val));
        if (tpl) {
            setEditorBody(tpl.body || '');
            // onChangeFormData('titleText', tpl.name || ''); // 제목을 템플릿명과 동기화하려면 주석 해제
        } else {
            setEditorBody('');
        }
    };

    const onSendMail = () => {
        Modal.confirm({
            title: '메일발송',
            content: '메일을 발송하시겠습니까?',
            okText: '확인',
            cancelText: '취소',
            onOk: async () => {
                const editorValue = (window as any).DEXT5?.getBodyValue(editorMailContentsRef.current);
                const submitData = {
                    ...formData,
                    subject: formData.titleText,
                    to: formData.mailRecipient.confirmed.map((recipient) => recipient.email),
                    from: formData.mailSender,
                    body: editorValue,
                    // 개별전송
                    individualSend: 'true',
                    // 템플릿 첨부파일
                    templateAttachments: [],
                    // 메일 첨부파일
                    attachment: [],
                };

                // 실제 전송 로직
                try {
                    messageApi.open({ type: 'loading', content: '처리중입니다...', duration: 0, key: 'msg' });
                    const formData = new FormData();
                    formData.append('subject', submitData.subject);
                    submitData.to.forEach((to) => {
                        formData.append('to', to);
                    });
                    formData.append('from', submitData.from);
                    formData.append('body', submitData.body);
                    formData.append('individualSend', submitData.individualSend);
                    formData.append('siteCode', '1000000322');
                    if (submitData.templateAttachments) {
                        //@ts-ignore
                        formData.append('templateAttachments', submitData.templateAttachments);
                    }
                    if (submitData.attachment) {
                        submitData.attachment.forEach((file: File) => {
                            formData.append('attachment', file);
                        });
                    }
                    await axios.post(`${process.env.NEXT_PUBLIC_BPT_API_URL}/mail/send`, formData, {
                        headers: {
                            'Content-Type': 'multipart/form-data',
                        },
                    });
                    messageApi.open({
                        type: 'success',
                        content: '처리가 완료되었습니다.',
                        key: 'msg',
                        onClose: async () => {
                            if (handleReject) {
                                await handleReject();
                            }
                            //@ts-ignore
                            queryClient.invalidateQueries(['mails']);
                            onGoBack();
                        },
                        duration: 1,
                    });
                } catch (error) {
                    messageApi.open({
                        type: 'error',
                        content: '처리 중 오류가 발생했습니다.',
                        key: 'msg',
                        duration: 1,
                    });
                }
            },
        });
    };

    // 에디터 설정
    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '288px',
        FocusInitObjId: 'editor-focus-guard',
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <div className=" border-t border-[#1e2124]">
            {contextHolder}

            {/* 발신인 */}
            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="발신인" />
                <div className="grid grid-cols-[1fr] items-center gap-2 p-2.5">
                    <input readOnly={true} placeholder="입력" className="h-9" value={formData.mailSender} onChange={(e) => onChangeFormData('mailSender', e.target.value)} />
                </div>
            </div>

            {/* 수신인 */}
            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="수신인" />
                <MailRecipientSection recipient={formData.mailRecipient} setRecipient={(val) => onChangeFormData('mailRecipient', val)} />
            </div>

            {/* 제목 */}
            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="제목" />
                <div className="grid grid-cols-[234px_1fr] gap-2 p-2.5">
                    <Select value={formData.titleCategory} onChange={handleTemplateSelect} className="h-[40px] w-[234px]">
                        {templates.map((item) => (
                            <Select.Option key={item.id} value={item.id}>
                                {item.name}
                            </Select.Option>
                        ))}
                    </Select>
                    <Input placeholder="입력" className="flex-1" value={formData.titleText} onChange={(e) => onChangeFormData('titleText', e.target.value)} />
                </div>
            </div>

            {/* 내용 */}
            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="내용" />
                <div className="flex h-[288px] grow flex-col items-end justify-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <div className={'w-full'}>
                        <DEXT5Editor
                            id={editorMailContentsRef.current}
                            config={config}
                            readOnly={false}
                            onLoaded={() => {
                                // 최초 로드시 본문 비우기(안정성)
                                setEditorBody('');
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* 첨부파일 */}
            <div className="grid hidden grid-cols-[114px_1fr] border-b">
                <TitleCell title="첨부파일" />
                <div className="flex items-center p-2.5">
                    <ControlFileInput files={formData.file ?? []} setFiles={(newFiles) => onChangeFormData('file', newFiles)} />
                </div>
            </div>

            {/* 버튼 */}
            <div className="flex justify-center gap-2 p-2.5">
                <Button onClick={onGoBack} text="뒤로" color="text-[#1e2124]" bg="bg-[#fff]" width="w-[108px]" height="h-[44px]" border=" border border-solid border-[#cdd1d0]" />
                <Button onClick={onSendMail} text="보내기" color="text-[#fff]" bg="bg-[#052561]" width="w-[108px]" height="h-[44px]" />
                <Button onClick={onReset} text="다시쓰기" color="text-[#256ef4]" bg="bg-[#fff]" width="w-[108px]" height="h-[44px]" border=" border border-solid border-[#256ef4]" />
            </div>
        </div>
    );
}
