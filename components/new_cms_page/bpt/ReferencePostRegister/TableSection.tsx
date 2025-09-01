'use client';

import LoadingDialog from '@/components/common/form/Loading';
import DEXT5Editor from '@/components/Dext5EditorWrapper';
// ⛔️ import { RadioInput } from '@/components/new_cms/common/input/RadioInput';  // 제거
import axios from '@/lib/axios';
import { uniqId } from '@/lib/functions';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { DatePicker, Input, message, Radio, Upload } from 'antd'; // ✅ Radio 추가
import type { UploadFile } from 'antd/es/upload/interface';
import dayjs, { Dayjs } from 'dayjs';
import { useRouter } from 'next/navigation'; // ✅ useRouter 사용
import React, { useEffect, useRef, useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';

const COUNT_DROPDOWN_ITEMS_CONDITION_1 = ['회원사 동향', '파일', `공지사항`, `FAQ`];

type Params = {
    boardType: string;
    id?: string;
};

const contentHeight = '500';

type FormValues = {
    fixedTop: 'true' | 'false';
    exposed: 'true' | 'false';
    title: string;
    date: Dayjs; // 표시용 (비활성)
    content: string; // DEXT5 값은 제출 시 주입
    files: UploadFile[];
};

const TableSection = ({ boardType, id = '' }: Params) => {
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();
    const router = useRouter(); // ✅

    // RHF -----------------------------------------------------------
    const {
        control,
        handleSubmit,
        reset,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        defaultValues: {
            fixedTop: 'false',
            exposed: 'true',
            title: '',
            date: dayjs(),
            content: '',
            files: [],
        },
    });

    // 데이터 조회 ----------------------------------------------------
    const dataFetchEnable = !!id && !isNaN(Number(id));
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['board', 'detail', id],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/article/${boardType.toUpperCase()}/${id}`);
            return data.result as any;
        },
        enabled: dataFetchEnable,
    });

    // DEXT5 ---------------------------------------------------------
    const editorContentRef = useRef(`dext5-editor_content${uniqId()}`);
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
            if (attempts > maxAttempts || trySetBodyValue()) {
                clearInterval(interval);
            }
            attempts++;
        }, 300);
    };

    useEffect(() => {
        setEditorContent(editorContentRef, rawData?.content);
    }, [rawData, isContentSet]);

    // 서버 데이터 → 폼 초기화 ---------------------------------------
    useEffect(() => {
        if (!rawData) return;
        reset({
            fixedTop: (rawData.isFixed?.toString?.() ?? 'false') as 'true' | 'false',
            exposed: (rawData.isExposed?.toString?.() ?? 'true') as 'true' | 'false',
            title: rawData.title ?? '',
            date: rawData.regDate ? dayjs(rawData.regDate) : dayjs(),
            content: rawData.content ?? '',
            files: [],
        });
    }, [rawData, reset]);

    // 제출 ----------------------------------------------------------
    const onSubmit: SubmitHandler<FormValues> = async (values) => {
        // DEXT5 본문 HTML을 제출 직전에 폼 값으로 반영
        const DEXT5 = (window as any).DEXT5;
        const html = DEXT5?.getBodyValue?.(editorContentRef.current) ?? '';
        setValue('content', html, { shouldDirty: true });

        // 파일 업로드 포함: multipart/form-data 구성
        const formData = new FormData();
        formData.append('fixedTop', values.fixedTop);
        formData.append('exposed', values.exposed);
        formData.append('title', values.title);
        formData.append('regDate', values.date?.toISOString?.() ?? new Date().toISOString());
        formData.append('content', html);

        (values.files || []).forEach((f) => {
            if (f.originFileObj) formData.append('attachment[]', f.originFileObj as File);
        });

        const urlBase = `${process.env.NEXT_PUBLIC_BPT_API_URL}/article/${boardType.toUpperCase()}`;
        const url = id ? `${urlBase}/${id}` : urlBase;

        // 디버그 출력
        // @ts-ignore
        for (const pair of formData.entries()) {
            console.log(`${pair[0]}: ${pair[1]}`);
        }

        messageApi.open({ type: 'loading', content: '처리중입니다...', duration: 0, key: 'msg' });
        try {
            await axios.post(url, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            messageApi.open({
                type: 'success',
                content: '처리가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['board']);
                    router.back(); // ✅ App Router 네비게이션
                },
            });
        } catch (error) {
            messageApi.open({
                type: 'error',
                content: '처리 중 오류가 발생했습니다.',
                key: 'msg',
                duration: 1,
            });
        }
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <form id={'articleForm'} onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col self-stretch border-t border-[#1e2124]">
            {contextHolder}

            {/* 상단고정 / 노출 여부 */}
            <div className="flex border-b border-[#cdd1d0]">
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">상단고정 여부</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <Controller
                        name="fixedTop"
                        control={control}
                        render={({ field }) => (
                            <Radio.Group value={field.value} onChange={(e) => field.onChange(e.target.value)}>
                                <Radio value="true">고정</Radio>
                                <Radio value="false">미고정</Radio>
                            </Radio.Group>
                        )}
                    />
                </div>

                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">노출 여부</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <Controller
                        name="exposed"
                        control={control}
                        render={({ field }) => (
                            <Radio.Group value={field.value} onChange={(e) => field.onChange(e.target.value)}>
                                <Radio value="true">노출</Radio>
                                <Radio value="false">미노출</Radio>
                            </Radio.Group>
                        )}
                    />
                </div>
            </div>

            {/* 제목 */}
            <div className="flex border-b border-[#cdd1d0]">
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">제목</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <Controller
                        name="title"
                        control={control}
                        rules={{ required: '제목을 입력해 주세요.' }}
                        render={({ field }) => (
                            <div className="flex w-full flex-col gap-1">
                                <Input {...field} placeholder="제목을 입력하세요" className={'h-[44px]'} />
                                {errors.title && <span className="text-xs text-red-500">{errors.title.message}</span>}
                            </div>
                        )}
                    />
                </div>
            </div>

            {/* 등록일 */}
            <div className="flex border-b border-[#cdd1d0]">
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">등록일</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <Controller
                        name="date"
                        control={control}
                        render={({ field }) => <DatePicker style={{ width: '260px', height: '44px' }} disabled value={field.value} onChange={(v) => field.onChange(v ?? dayjs())} />}
                    />
                </div>
            </div>

            {/* 내용 */}
            <div className={`flex h-[${contentHeight}px] border-b border-[#cdd1d0]`}>
                <div className="flex h-full w-[210px] min-w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">내용</p>
                </div>
                <div className="flex w-full grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5 ">
                    <div className={`h-[${contentHeight}px] w-full`}>
                        <DEXT5Editor
                            id={editorContentRef.current}
                            config={{
                                HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
                                ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
                                Width: '100%',
                                Height: `${contentHeight}px`,
                                FocusInitObjId: 'editor-focus-guard',
                            }}
                            readOnly={false}
                            onLoaded={() => {}}
                        />
                    </div>
                </div>
            </div>

            {/* 첨부파일 */}
            <div className="flex border-b border-[#cdd1d0]">
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">첨부파일</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <Controller
                        name="files"
                        control={control}
                        render={({ field }) => (
                            <Upload beforeUpload={() => false} fileList={field.value} onChange={({ fileList }) => field.onChange(fileList)} maxCount={10} listType="text">
                                <button type="button" className="flex h-[44px] items-center gap-5 rounded-[5px] border border-solid border-[#256ef4] bg-[#ecf2fe] px-10">
                                    <p className="text-center text-[15px] font-bold leading-[10%] text-[#0b50d0]">파일선택</p>
                                </button>
                            </Upload>
                        )}
                    />
                </div>
            </div>
        </form>
    );
};

export default TableSection;
