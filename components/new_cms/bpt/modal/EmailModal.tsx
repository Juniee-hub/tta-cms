'use client';

import DEXT5Editor from '@/components/Dext5EditorWrapper';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import axios from '@/lib/axios';
import { uniqId } from '@/lib/functions';
import { useQueryClient } from '@tanstack/react-query';
import { message, Modal } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import Button from '../../common/form/Button';
import ControlFileInput, { FileItem } from '../../common/form/ControlFileInput';
import Input from '../../common/form/Input';

import TitleCell from '../table/tableB/TitleCell';
import MailRecipientSection, { MailRecipient } from './MailRecipientSection';

interface Props {
    onGoBack: () => void;
    handleReject?: () => Promise<void>;
}

export interface FormData {
    mailSender: string;
    mailRecipient: { list: MailRecipient[]; confirmed: MailRecipient[]; isChecked: boolean };
    titleCategory: string;
    titleText: string;
    content: string;
    file: FileItem[] | null;
}

export default function EmailModal({ onGoBack,handleReject }: Props) {
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();
    const editorMailContentsRef = useRef(`dext5-editor_mail-contents${uniqId()}`);

    const [formData, setFormData] = useState<FormData>({
        mailSender: '',
        mailRecipient: { list: [], confirmed: [], isChecked: false },
        titleCategory: '직접 입력',
        titleText: '',
        content: '',
        file: [{ id: 1, file: null }],
    });

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    const onReset = () => {
        setFormData({
            mailSender: '',
            mailRecipient: { list: [], confirmed: [], isChecked: false },
            titleCategory: '직접 입력',
            titleText: '',
            content: '',
            file: [{ id: 1, file: null }],
        });
    };

    const onChangeFormData = <T extends keyof FormData>(key: T, value: FormData[T]) => {
        setFormData((prev) => ({
            ...prev,
            [key]: value,
        }));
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
                    //개별전송
                    individualSend: '',
                    //템플릿 첨부파일
                    templateAttachments: [],
                    //메일 첨부파일
                    attachment: [],
                };
                try {
                    messageApi.open({ type: 'loading', content: '처리중입니다...', duration: 0, key: 'msg' });
                    await axios.post(`${process.env.NEXT_PUBLIC_BPT_API_URL}/mail/send`, submitData);
                    messageApi.open({
                        type: 'success',
                        content: '처리가 완료되었습니다.',
                        key: 'msg',
                        onClose: async () => {
                            if (handleReject) {
                                await handleReject();
                            }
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

    // 에디터 초기화
    const [isContentSet, setIsContentSet] = useState(false);
    const setEditorContent = (editorRef: React.MutableRefObject<string>, bodyData: string | undefined) => {
        if (!bodyData || isContentSet) return;

        const trySetBodyValue = () => {
            const DEXT5 = (window as any).DEXT5;

            // 에디터가 존재하고 준비되었는지 확인
            const isReady = DEXT5?.SetBodyValue && typeof DEXT5.SetBodyValue === 'function' && document.getElementById(editorRef.current); // DOM 존재 확인도 추가

            if (isReady) {
                try {
                    DEXT5.SetBodyValue(bodyData, editorRef.current);
                    setIsContentSet(true);
                    return true;
                } catch (e) {
                    console.warn('SetBodyValue 실패:', e);
                }
            }

            return false;
        };

        let attempts = 0;
        const maxAttempts = 20; // 6초 정도
        const interval = setInterval(() => {
            if (attempts > maxAttempts || trySetBodyValue()) {
                clearInterval(interval);
            }
            attempts++;
        }, 300);
    };

    useEffect(() => {
        setEditorContent(editorMailContentsRef, '');
    }, [isContentSet, setEditorContent]);

    const COUNT_DROPDOWN_ITEMS_CONDITION_1 = ['직접 입력', '분담금 납입완료', '투표권상실 예고', '투표권상실 처리 완료', '반려', '회원사'];

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '288px',
        FocusInitObjId: 'editor-focus-guard',
    };

    return (
        <div className=" border-t border-[#1e2124]">
            {contextHolder}
            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="발신인" />
                <div className="grid grid-cols-[1fr] items-center gap-2 p-2.5">
                    <Input placeholder="입력" className="h-9" value={formData.mailSender} onChange={(e) => onChangeFormData('mailSender', e.target.value)} />
                </div>
            </div>

            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="수신인" />
                <MailRecipientSection recipient={formData.mailRecipient} setRecipient={(val) => onChangeFormData('mailRecipient', val)} />
            </div>

            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="제목" />
                <div className="grid grid-cols-[234px_1fr] gap-2 p-2.5">
                    <Dropdown
                        label={labelHandler('직접 입력', formData.titleCategory)}
                        items={COUNT_DROPDOWN_ITEMS_CONDITION_1}
                        currentValue={formData.titleCategory}
                        onChangeValue={(val) => onChangeFormData('titleCategory', val)}
                    />
                    <Input placeholder="입력" className="flex-1" value={formData.titleText} onChange={(e) => onChangeFormData('titleText', e.target.value)} />
                </div>
            </div>

            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="내용" />
                <div className="flex h-[288px] grow flex-col items-end justify-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <div className={'w-full'}>
                        <DEXT5Editor id={editorMailContentsRef.current} config={config} readOnly={false} onLoaded={() => {}} />
                    </div>
                    {/*<div className="flex w-[100%] justify-end">*/}
                    {/*    <Button text="미리보기" color="text-[#1e2124]" bg="bg-[#fff]" width="w-[auto]" height="h-[44px]" border=" border border-solid border-[#cdd1d0]" />*/}
                    {/*</div>*/}
                </div>
            </div>

            <div className="grid grid-cols-[114px_1fr] border-b">
                <TitleCell title="첨부파일" />
                <div className="flex items-center p-2.5">
                    <ControlFileInput files={formData.file ?? []} setFiles={(newFiles) => onChangeFormData('file', newFiles)} />
                </div>
            </div>

            <div className="flex justify-center gap-2 p-2.5">
                <Button onClick={onGoBack} text="뒤로" color="text-[#1e2124]" bg="bg-[#fff]" width="w-[108px]" height="h-[44px]" border=" border border-solid border-[#cdd1d0]" />
                <Button onClick={onSendMail} text="보내기" color="text-[#fff]" bg="bg-[#052561]" width="w-[108px]" height="h-[44px]" />
                <Button onClick={onReset} text="다시쓰기" color="text-[#256ef4]" bg="bg-[#fff]" width="w-[108px]" height="h-[44px]" border=" border border-solid border-[#256ef4]" />
            </div>
        </div>
    );
}
