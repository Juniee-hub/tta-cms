'use client';
import DEXT5Editor from '@/components/Dext5EditorWrapper';
import FormField from '@/components/new_cms/common/form/FormField';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { uniqId } from '@/lib/functions';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Input, message, Upload } from 'antd';
import type { UploadFile } from 'antd/es/upload/interface';
import { useParams, useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

interface Props {
    children: React.ReactNode;
}

type FormValues = {
    title: string;
    contents: string; // DEXT5 본문 HTML
    files: UploadFile<any>[]; // antd Upload fileList
};

const FormSection = ({ children }: Props) => {
    const queryClient = useQueryClient();
    const { id } = useParams<{ id?: string }>();
    const editorSiteFormulaRef = useRef(`dext5-editor_site_formula${uniqId()}`);
    const router = useRouter();
    const [messageApi, contextHolder] = message.useMessage();
    // RHF
    const {
        register,
        handleSubmit,
        control,
        reset,
        setValue,
        formState: { isSubmitting },
    } = useForm<FormValues>({
        defaultValues: {
            title: '',
            contents: '',
            files: [],
        },
    });

    // 에디터 초기화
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
        const maxAttempts = 20; // 약 6초
        const interval = setInterval(() => {
            if (attempts > maxAttempts || trySetBodyValue()) {
                clearInterval(interval);
            }
            attempts++;
        }, 300);
    };

    // 상세 조회
    const { data, isLoading } = useQuery({
        queryKey: ['inquiryTemplateDetail', id],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/inquiry/template/details`, { params: { templateId: id } });
            return data.result;
        },
        select: (d) => d,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        enabled: !!id,
    });

    // API 결과를 RHF에 초기화
    useEffect(() => {
        if (!data) return;
        reset({
            title: data.templateTitle ?? data.koTitle ?? '',
            contents: data.templateContent ?? '',
            files: data.fileList,
        });
        // 에디터도 함께 세팅
        setEditorContent(editorSiteFormulaRef, data.templateContent);
    }, [data, reset]);

    // 에디터가 비동기 로딩되므로, 데이터 없을 때도 재시도 가능하도록
    useEffect(() => {
        if (data?.contents) setEditorContent(editorSiteFormulaRef, data.contents);
        // isContentSet 변화를 의존성에 넣지 않음(무한 루프 방지)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data?.contents]);

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
        FocusInitObjId: 'editor-focus-guard',
    };

    // antd Upload value 이벤트 -> RHF 값 매핑
    const normFile = (e: any): UploadFile[] => {
        if (Array.isArray(e)) return e as UploadFile[];
        return e?.fileList ?? [];
    };

    // 제출
    const onSubmit = handleSubmit(async (values) => {
        // 제출 직전 DEXT5 본문 읽어오기
        const DEXT5 = (window as any).DEXT5;
        const editorId = editorSiteFormulaRef.current;

        let html = values.contents;
        try {
            const getter = DEXT5?.getBodyValue || DEXT5?.GetHtmlValue || DEXT5?.GetBodyHtmlValue; // 구현체에 따라 다를 수 있어 순차 시도
            if (typeof getter === 'function') {
                html = getter(editorId);
                setValue('contents', html, { shouldValidate: false, shouldDirty: false });
            }
        } catch (e) {
            console.warn('에디터 본문 읽기 실패, 기존 form 값 사용:', e);
        }

        // files는 values.files로 접근 가능(Upload의 fileList)
        // 여기서 FormData 구성 등 후속 로직 수행
        const formData = new FormData();
        formData.append('templateTitle', values.title ?? '');
        if (id) {
            formData.append('templateId', id);
        }
        formData.append('templateContent', html ?? '');

        (values.files ?? []).forEach((f) => {
            // antd UploadFile의 originFileObj 존재 시만 첨부
            if (f.originFileObj) formData.append('attachFiles', f.originFileObj as File);
        });

        messageApi.open({ type: 'loading', content: '처리중입니다.', duration: 0, key: 'msg' });
        try {
            const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/inquiry/template/update`;
            await axios.post(apiUrl, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: async () => {
                    await queryClient.invalidateQueries({ queryKey: ['inquiryTemplate'] });
                    await queryClient.invalidateQueries({ queryKey: ['inquiryTemplateDetail'] });
                    router.back();
                },
            });
        } catch (error) {
            messageApi.open({ type: 'error', content: '에러. 다시 시도해주세요.', key: 'msg' });
        }

        console.log('제출 payload 미리보기:', { ...values, contents: html });
    });

    return (
        <form onSubmit={onSubmit} className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]">
            {contextHolder}
            <FormField label="제목" isRequired>
                <Controller
                    name={'title'}
                    control={control}
                    render={({ field }) => {
                        return <Input {...field} className="h-[44px]" placeholder="제목 영역입니다. (단순 표출, 수정불가)" />;
                    }}
                />
            </FormField>

            <FormField label="내용">
                <div className="w-full">
                    {/* RHF와 직접 바인딩 대신 제출 직전에 읽는 방식 */}
                    <DEXT5Editor id={editorSiteFormulaRef.current} config={config} readOnly={false} onLoaded={() => {}} />
                </div>
            </FormField>

            <FormField label="첨부파일">
                <Controller
                    control={control}
                    name="files"
                    render={({ field: { value, onChange } }) => (
                        <Upload
                            fileList={value}
                            beforeUpload={() => false} // 자동 업로드 방지(선택만)
                            onChange={(info) => onChange(info.fileList)}
                            // getValueFromEvent와 동일 효과를 위해 onChange에서 직접 전달
                        >
                            <Button width="w-[139px]" variant="allBlue" fontWeight="bold" className="cursor-pointer">
                                파일 선택
                            </Button>
                        </Upload>
                    )}
                />
            </FormField>

            {/* 하단 액션 영역 등 children */}
            {children}
        </form>
    );
};

export default FormSection;
