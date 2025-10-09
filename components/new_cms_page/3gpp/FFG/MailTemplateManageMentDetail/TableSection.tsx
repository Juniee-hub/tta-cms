'use client';

import LoadingDialog from '@/components/common/form/Loading';
import DEXT5Editor from '@/components/Dext5EditorWrapper';
import axios from '@/lib/axios';
import { uniqId } from '@/lib/functions';
import { useQuery } from '@tanstack/react-query';
import { Input, message, Upload } from 'antd';
import type { UploadFile } from 'antd/es/upload/interface';
import { usePathname } from 'next/navigation';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import dayjs from 'dayjs';

export type MailTemplateForm = {
    title: string;
    files: UploadFile[];
    deletedAttachment: number[]; // ✅ 기존 첨부 중 삭제한 항목의 ID 목록
};

type Props = {
    // 모달 OK에서 직접 호출
    bindSubmit?: (fn: () => Promise<void>) => void;
    // 기존 formRef 방식도 호환 (선택)
    formRef?: React.RefObject<HTMLFormElement>;
};

type MailTemplate = {
    name: string;
    body: string;
    writer: string;
    authorId: string;
    createdAt: string;
    attachmentsIdAndName: { id: number; url: string; filename: string }[];
};

const TableSection = ({ bindSubmit, formRef }: Props) => {
    const usePath = usePathname();
    const templateId = usePath?.split('/').slice(-1)[0];
    const dataFetchEnable = !!templateId && !isNaN(Number(templateId));

    const fetchExistingAsBlob = async (file: UploadFile) => {
        const id = file.uid.replace('existing-', '');

        const fileApiBase = process.env.NEXT_PUBLIC_BPT_API_URL || process.env.NEXT_PUBLIC_BASE_URL || '';
        const fileBase = fileApiBase.replace('/api-admin/v1', '');

        const response = await axios.get(`${fileBase}/files/MAIL/${templateId}/${id}`, { responseType: 'blob' });
        return {
            blob: response.data,
            filename: file.name,
        };
    };

    const handleDownload = async (file: UploadFile) => {
        try {
            if (file.originFileObj) {
                const blobUrl = URL.createObjectURL(file.originFileObj as File);
                const a = document.createElement('a');
                a.href = blobUrl;
                a.download = file.name || 'download';
                document.body.appendChild(a);
                a.click();
                a.remove();
                setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
                return;
            }

            const { blob, filename } = await fetchExistingAsBlob(file);
            const blobUrl = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = blobUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
        } catch (e) {
            message.error('첨부파일을 불러오지 못했습니다.');
            console.error(e);
        }
    };
    const { control, reset, handleSubmit, trigger, getValues, setValue, formState } = useForm<MailTemplateForm>({
        mode: 'onSubmit',
        defaultValues: {
            title: '',
            files: [],
            deletedAttachment: [], // ✅ 초기화
        },
    });

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['mail-template', templateId],
        queryFn: async () => {
            const { data } = await axios.get<{ result: MailTemplate }>(`${process.env.NEXT_PUBLIC_BPT_API_URL}/mail/template/${templateId}`);
            return data.result;
        },
        enabled: dataFetchEnable,
    });

    const editorTemplateRef = useRef(`dext5-editor_${uniqId()}`);

    //Dext5 에디터 초기화 Start
    const [isContentSet, setIsContentSet] = useState(false);

    const setEditorContent = (editorRef: React.MutableRefObject<string>, bodyData: string | undefined) => {
        if (!bodyData || isContentSet) return;
        const trySetBodyValue = () => {
            const DEXT5 = (window as any).DEXT5;
            const isReady = DEXT5?.SetBodyValue && typeof DEXT5.SetBodyValue === 'function' && document.getElementById(editorRef.current);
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
        const maxAttempts = 20;
        const interval = setInterval(() => {
            if (attempts > maxAttempts || trySetBodyValue()) clearInterval(interval);
            attempts++;
        }, 300);
    };

    useEffect(() => {
        if (rawData) {
            // ✅ 기존 첨부를 UploadFile[]로 매핑
            const existingFiles: UploadFile[] = (rawData.attachmentsIdAndName ?? []).map((att: any) => ({
                uid: `existing-${att.id}`, // ← 나중에 id 추출용
                name: att.filename,
                status: 'done',
                // url: 넣지 않음! (기본 앵커 클릭 방지)
                // 필요 시 썸네일만 쓰고 싶다면 thumbUrl 정도만 사용
            }));

            reset({
                title: rawData.name ?? '',
                files: existingFiles, // ✅ 기존 첨부 표시
                deletedAttachment: [],
            });
            setEditorContent(editorTemplateRef, rawData.body);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [rawData, reset]);

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
        FocusInitObjId: 'editor-focus-guard',
    };
    //Dext5 에디터 초기화 End

    // 실제 제출 로직
    const onSubmit = useCallback(
        async (data: MailTemplateForm) => {
            const formData = new FormData();
            formData.append('siteCode', '1000000322');
            formData.append('name', data.title);
            formData.append('body', (window as any).DEXT5?.getBodyValue(editorTemplateRef.current) || '');

            // Antd Upload 파일 처리: 새로 추가된 파일은 originFileObj를 사용
            (data.files || []).forEach((file) => {
                if (file.originFileObj) {
                    formData.append('attachment', file.originFileObj as File);
                } else {
                    // 서버에 이미 존재하는 첨부를 유지/전달해야 하면,
                    // 별도 필드를 통해 id 목록을 보내는 방식 등을 적용하세요.
                    // 예: formData.append('keepAttachmentUids', file.uid);
                }
            });

            if (data.deletedAttachment.length > 0) {
                const deleted = data.deletedAttachment ?? [];
                //@ts-ignore
                formData.append('deletedAttachment', deleted);
            }

            // 디버깅
            // @ts-ignore
            for (const pair of formData.entries()) {
                console.log(`${pair[0]}: `, pair[1]);
            }

            const url = `${process.env.NEXT_PUBLIC_BPT_API_URL}/mail/template${dataFetchEnable ? `/${templateId}` : ''}`;
            // return false;
            await axios.post(url, formData);
        },
        [dataFetchEnable, templateId]
    );

    // RHF 검증 후 onSubmit 실행 (모달 OK에서 호출)
    const submitRunner = useCallback(async () => {
        const valid = await trigger();
        if (!valid) {
            const msg = (formState.errors.title?.message as string) || '필수 항목을 확인해주세요.';
            throw new Error(msg);
        }
        const values = getValues();
        await onSubmit(values);
    }, [trigger, getValues, onSubmit, formState.errors]);

    // 상위에 제출 함수를 제공
    useEffect(() => {
        bindSubmit?.(submitRunner);
    }, [bindSubmit, submitRunner]);

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <form id="mail-template-form" onSubmit={handleSubmit(onSubmit)} ref={formRef as any}>
            <section className="mt-6 flex flex-col self-stretch border-t border-[#1e2124]">
                {/* 템플릿 제목 */}
                <div className="flex border-b border-[#cdd1d0]">
                    <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                        <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">템플릿 제목</p>
                    </div>
                    <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                        <Controller
                            name="title"
                            control={control}
                            rules={{ required: '템플릿 제목을 입력하세요.' }}
                            render={({ field }) => (
                                <div className="w-full">
                                    <Input
                                        className={'h-[44px]'}
                                        {...field}
                                        placeholder="제목을 입력하세요"
                                        // antd v5: status를 통해 에러 표시 가능
                                        status={formState.errors.title ? 'error' : ''}
                                    />
                                    {formState.errors.title && <div className="mt-1 text-sm text-red-500">{formState.errors.title.message as string}</div>}
                                </div>
                            )}
                        />
                    </div>
                </div>

                {/* 작성자 / 등록일 */}
                <div className="flex border-b border-[#cdd1d0]">
                    <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                        <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">작성자</p>
                    </div>
                    <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                        <p className="text-[15px] font-medium text-[#1e2124]">{rawData?.authorId ?? '—'}</p>
                    </div>
                    <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                        <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">등록일</p>
                    </div>
                    <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                        <p className="text-[15px] font-medium text-[#1e2124]">{dayjs(rawData?.createdAt).format('YYYY-MM-DD HH:mm:ss') ?? '—'}</p>
                    </div>
                </div>

                {/* 내용 (DEXT5) */}
                <div className="flex h-[500px] border-b border-[#cdd1d0]">
                    <div className="flex h-full w-[210px] min-w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                        <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">내용</p>
                    </div>
                    <div className="flex w-full grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5 ">
                        <div className="w-full">
                            <DEXT5Editor id={editorTemplateRef.current} config={config} readOnly={false} onLoaded={() => {}} />
                        </div>
                    </div>
                </div>

                {/* 첨부파일: Antd Upload */}
                <div className="flex border-b border-[#cdd1d0]">
                    <div className="flex w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                        <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">첨부파일</p>
                    </div>
                    <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                        <Controller
                            name="files"
                            control={control}
                            render={({ field: { value, onChange } }) => (
                                <Controller
                                    name="files"
                                    control={control}
                                    render={({ field: { value, onChange } }) => (
                                        <Upload
                                            multiple
                                            beforeUpload={() => false}
                                            onPreview={handleDownload}
                                            onChange={({ fileList }) => {
                                                // fileList의 변경 사항을 확인
                                                const currentFiles = value as UploadFile[];
                                                const removedFiles = currentFiles.filter(
                                                    (currentFile) =>
                                                        // 새 fileList에 없는 파일을 찾음
                                                        !fileList.some((newFile) => newFile.uid === currentFile.uid)
                                                );

                                                // 삭제된 기존 첨부파일의 ID를 저장
                                                const deletedIds = removedFiles
                                                    .map((file) => {
                                                        // existing-7 형태의 uid에서 숫자만 추출
                                                        const match = file.uid.match(/^existing-(\d+)$/);
                                                        return match ? parseInt(match[1]) : null;
                                                    })
                                                    .filter((id): id is number => id !== null);

                                                if (deletedIds.length > 0) {
                                                    const prevDeleted = getValues('deletedAttachment') || [];
                                                    // deletedAttachment 필드 업데이트
                                                    setValue('deletedAttachment', [...prevDeleted, ...deletedIds]);
                                                }

                                                // files 필드 업데이트
                                                onChange(fileList as UploadFile[]);
                                            }}
                                            fileList={(value as UploadFile[]) || []}
                                            listType="text"
                                        >
                                            <button type="button" className="flex h-[44px] items-center gap-5 rounded-[5px] border border-solid border-[#256ef4] bg-[#ecf2fe] px-10">
                                                <p className="text-center text-[15px] font-bold leading-[10%] text-[#0b50d0]">파일선택</p>
                                            </button>
                                        </Upload>
                                    )}
                                />
                            )}
                        />
                    </div>
                </div>

                {/* 브라우저/엔터키 호환용 숨김 submit */}
                <button type="submit" style={{ display: 'none' }} aria-hidden />
            </section>
        </form>
    );
};

export default TableSection;
