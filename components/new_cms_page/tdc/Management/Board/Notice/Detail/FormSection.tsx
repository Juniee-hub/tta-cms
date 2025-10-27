'use client';

import DEXT5Editor from '@/components/Dext5EditorWrapper';
import FormField from '@/components/new_cms/common/form/FormField';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { IS_HEADER_FIXED, IS_VISIBLE } from '@/lib/data/common/dropdown'; // ['표출','미표출'], ['고정','미고정']
import { uniqId } from '@/lib/functions';
import { useQuery } from '@tanstack/react-query';
import { message, Radio, Upload } from 'antd';
import type { UploadFile } from 'antd/es/upload/interface';
import { useParams, useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import NoticePreviewModalContent from './NoticePreviewModalContent';

interface Props {
    children: React.ReactNode;
    state?: string;
}

type FormValues = {
    title: string;
    contents: string; // DEXT5 본문 HTML
    files: UploadFile<any>[]; // antd Upload fileList
    isVisible: string; // '표출' | '미표출'
    isHeaderFixed: string; // '고정' | '미고정'
};

const FormSection = ({ children, state }: Props) => {
    const { id } = useParams<{ id?: string }>();
    const editorIdRef = useRef(`dext5-editor_site_content${uniqId()}`);
    const router = useRouter();
    const [messageApi, contextHolder] = message.useMessage();

    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const isUpdate = state === 'update';
    const today = new Date().toISOString().split('T')[0];

    // 에디터 초기화 (본문 세팅)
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
            if (attempts > maxAttempts || trySetBodyValue()) clearInterval(interval);
            attempts++;
        }, 300);
    };

    // RHF
    const {
        handleSubmit,
        control,
        reset,
        formState: { isSubmitting },
    } = useForm<FormValues>({
        defaultValues: {
            title: '',
            contents: '',
            files: [],
            isVisible: '', // '표출' | '미표출'
            isHeaderFixed: '', // '고정' | '미고정'
        },
    });

    // 상세 조회(수정 모드일 때만)
    const { data } = useQuery({
        queryKey: ['boardNotice', id],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/board/cmsNoticeDetailes`, { params: { boardId: id } });
            return data.result;
        },
        enabled: !!id,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        select: (d) => d,
    });

    // 사용자 조회(수정 모드일 때만)
    const loginIdUser = JSON.parse(localStorage.getItem('user') || '{}').username;
    const { data: userData } = useQuery({
        queryKey: ['userData'],
        queryFn: async () => {
            const { data } = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/portal/cms/users/get-user-info`, {
                loginId: loginIdUser,
            });
            return data.result;
        },
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        select: (d) => d,
    });

    // 서버 값 → 보기 문자열 매핑(있으면 사용)
    const mapVisibleToLabel = (v: any): string => {
        if (v === 'Y' || v === true) return '표출';
        if (v === 'N' || v === false) return '미표출';
        if (v === '표출' || v === '미표출') return v;
        return '';
    };
    const mapFixedToLabel = (v: any): string => {
        if (v === 'Y' || v === true) return '고정';
        if (v === 'N' || v === false) return '미고정';
        if (v === '고정' || v === '미고정') return v;
        return '';
    };

    useEffect(() => {
        if (!data) return;

        reset({
            title: data.templateTitle ?? data.koTitle ?? '',
            contents: data.templateContent ?? '',
            files: data.fileList ?? [],
            isVisible: mapVisibleToLabel(data.displayYn ?? data.visibleYn),
            // 백엔드 스펙: 포트 고정 Y/N → potShowFlag
            isHeaderFixed: mapFixedToLabel(data.potShowFlag ?? data.headerFixedYn),
        });

        setEditorContent(editorIdRef, data.templateContent);
    }, [data, reset]);

    // DEXT5 설정
    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
        FocusInitObjId: 'editor-focus-guard',
    };

    // 보기 문자열 → Y/N
    const toYn = (s: string) => (s === '표출' || s === '고정' ? 'Y' : s ? 'N' : '');

    // ---- 등록 호출 ----
    const createNotice = async (form: FormValues) => {
        // 1) 에디터 본문 최신화
        try {
            const DEXT5 = (window as any).DEXT5;
            if (DEXT5?.GetBodyValue) {
                form.contents = DEXT5.GetBodyValue(editorIdRef.current) || '';
            }
        } catch {
            // ignore
        }

        // 2) FormData 구성
        const fd = new FormData();
        fd.append('title', form.title ?? '');
        fd.append('content', form.contents ?? '');
        fd.append('displayYn', toYn(form.isVisible));
        fd.append('potShowFlag', toYn(form.isHeaderFixed));

        //  생성자 필요 시 세팅(토큰/프로필에서 가져오기)
        fd.append('creator', userData?.username ?? '');

        // 에디터 이미지 메타(선택): DEXT5를 쓰면 서버에서 처리하는 경우가 많아 보통 생략 가능
        // 필요하면 아래 주석 참고해서 값 채워주세요.
        // fd.append('arrayEditorSavePath', '[]');
        // fd.append('arrayEditorSaveName', '[]');
        // fd.append('arrayEditorOrgName', '[]');
        // fd.append('arrayEditorMimeType', '[]');

        // 첨부파일: antd Upload의 originFileObj 사용
        for (const f of form.files ?? []) {
            const raw = (f as any).originFileObj as File | undefined;
            if (raw) fd.append('attachFiles', raw, raw.name);
            // 수정 모드에서 서버 파일(기존 파일)은 originFileObj가 없으므로 스킵
        }

        // 3) 요청
        const url = `${process.env.NEXT_PUBLIC_TDC_API_URL}/board/${!!id ? 'cmsNoticeUpdate' : 'cmsNoticeInsert'}`;
        // 스웨거 캡처 상 경로가 '/api/v1/TTA/cms/board/cmsNoticeInsert' 라면
        // 환경에 맞춰 앞에 '/api/v1' 을 붙여주세요.
        // const url = `${process.env.NEXT_PUBLIC_TDC_API_URL}/api/v1/TTA/cms/board/cmsNoticeInsert`;

        await axios.post(url, fd, {
            headers: { 'Content-Type': 'multipart/form-data' },
            // timeout 등 필요 시 추가
        });
    };

    // 제출
    const onSubmit = async (form: FormValues) => {
        try {
            messageApi.open({ type: 'loading', content: '등록 중입니다…', duration: 0 });
            await createNotice(form);
            messageApi.destroy();
            message.success('등록이 완료되었습니다.');

            // TODO: 완료 후 이동 경로 지정
            // router.push('/cms/board/notice'); // 목록 페이지가 있다면
            router.back();
        } catch (err: any) {
            messageApi.destroy();
            message.error(err?.response?.data?.message ?? '등록에 실패했습니다.');
            console.error(err);
        }
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}

            {isUpdate && (
                <FormField label="작성자">
                    <p className="place-content-center">홍길동</p>
                </FormField>
            )}

            <FormField label="등록일">
                <p className="place-content-center">{today}</p>
            </FormField>

            <FormField label="제목" isRequired>
                <Controller
                    control={control}
                    name="title"
                    rules={{ required: '제목을 입력해주세요.' }}
                    render={({ field, fieldState: { error } }) => (
                        <div className="w-full">
                            <Input {...field} placeholder="제목 입력란입니다." />
                            {error && <p className="mt-1 text-sm text-red-500">{error.message}</p>}
                        </div>
                    )}
                />
            </FormField>

            {/* 표출 여부 */}
            <FormField label="표출 여부" isRequired>
                <Controller
                    control={control}
                    name="isVisible"
                    rules={{ required: '표출 여부를 선택해주세요.' }}
                    render={({ field, fieldState: { error } }) => (
                        <div>
                            <Radio.Group {...field}>
                                {IS_VISIBLE.map((label) => (
                                    <Radio key={label} value={label}>
                                        {label}
                                    </Radio>
                                ))}
                            </Radio.Group>
                            {error && <p className="mt-1 text-sm text-red-500">{error.message}</p>}
                        </div>
                    )}
                />
            </FormField>

            {/* 상단 고정 */}
            <FormField label="상단 고정" isRequired>
                <Controller
                    control={control}
                    name="isHeaderFixed"
                    rules={{ required: '상단 고정 여부를 선택해주세요.' }}
                    render={({ field, fieldState: { error } }) => (
                        <div>
                            <Radio.Group {...field}>
                                {IS_HEADER_FIXED.map((label) => (
                                    <Radio key={label} value={label}>
                                        {label}
                                    </Radio>
                                ))}
                            </Radio.Group>
                            {error && <p className="mt-1 text-sm text-red-500">{error.message}</p>}
                        </div>
                    )}
                />
            </FormField>

            <FormField label="내용">
                <div className="flex w-full flex-col gap-[10px]">
                    <DEXT5Editor id={editorIdRef.current} config={config} readOnly={false} onLoaded={() => {}} />
                    {/* <Button width="w-[120px]" variant="blue" fontWeight="bold" onClick={() => setIsPreviewOpen(true)} className="self-end">
            미리보기
          </Button> */}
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
                        >
                            <Button width="w-[139px]" variant="allBlue" fontWeight="bold" className="cursor-pointer">
                                파일 선택
                            </Button>
                        </Upload>
                    )}
                />
            </FormField>

            {/* 하단 버튼 영역에서 submit 트리거 */}
            {children}

            <NoticePreviewModalContent isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} />
        </form>
    );
};

export default FormSection;
