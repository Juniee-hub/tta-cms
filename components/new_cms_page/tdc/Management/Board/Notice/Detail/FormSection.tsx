'use client';

import DEXT5Editor from '@/components/Dext5EditorWrapper';
import FormField from '@/components/new_cms/common/form/FormField';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { IS_HEADER_FIXED, IS_VISIBLE } from '@/lib/data/common/dropdown';
import { uniqId } from '@/lib/functions';
import { useQuery, useQueryClient } from '@tanstack/react-query';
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

// 서버가 주는 파일 객체 타입(참고)
type ServerFile = {
    fileId: number;
    fileName: string;
    filePath: string; // 예: /data/tdc/board/notice/xxx.jpg (미리보기엔 보통 downloadUrl 사용)
    downloadUrl: string; // 예: /api/v1/TTA/popularPage/common/fileDownload?fileId=1000831
    downloadCount: string;
    fileType: string; // 'jpg' 등
};

const FormSection = ({ children, state }: Props) => {
    const { id } = useParams<{ id?: string }>();
    const editorIdRef = useRef(`dext5-editor_site_content${uniqId()}`);
    const router = useRouter();
    const [messageApi, contextHolder] = message.useMessage();

    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const isUpdate = state === 'update';
    const today = new Date().toISOString().split('T')[0];
    const queryClient = useQueryClient();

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
        watch,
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

    // 상세 조회
    const { data } = useQuery({
        queryKey: ['boardNotice', id],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/board/cmsNoticeDetailes`, { params: { boardId: id } });
            return data.result as {
                boardId: number;
                title: string;
                content: string;
                creator: string;
                createdDate: string;
                updatedDate: string;
                viewCount: string;
                potShowFlag: 'Y' | 'N';
                displayYn: 'Y' | 'N';
                displayOrder: string;
                fileList?: ServerFile[];
            };
        },
        enabled: !!id,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
    });

    // 사용자 조회
    const loginIdUser = JSON.parse(localStorage.getItem('user') || '{}').username;
    const { data: userData } = useQuery({
        queryKey: ['userData'],
        queryFn: async () => {
            const { data } = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/portal/cms/users/get-user-info`, { loginId: loginIdUser });
            return data.result;
        },
        refetchOnWindowFocus: false,
        refetchOnMount: false,
    });

    // 서버 값 → 보기 문자열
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

    // 확장자 → 대략적 MIME 추정(서버가 blob.type 제공 안 할 때 보조용)
    const guessMimeByExt = (nameOrExt: string) => {
        const ext = (nameOrExt.split('.').pop() || '').toLowerCase();
        const table: Record<string, string> = {
            jpg: 'image/jpeg',
            jpeg: 'image/jpeg',
            png: 'image/png',
            gif: 'image/gif',
            pdf: 'application/pdf',
            doc: 'application/msword',
            docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            xls: 'application/vnd.ms-excel',
            xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            zip: 'application/zip',
            txt: 'text/plain',
        };
        return table[ext] || 'application/octet-stream';
    };

    // 개별 서버 파일(UploadFile)을 axios로 받아 File로 변환
    const downloadServerUploadFileAsFile = async (uf: UploadFile): Promise<File | null> => {
        // 우선순위: uf.url → uf.thumbUrl → response.downloadUrl
        const url =
            (typeof uf.url === 'string' && uf.url) || (typeof uf.thumbUrl === 'string' && uf.thumbUrl) || (typeof (uf.response as any)?.downloadUrl === 'string' && (uf.response as any).downloadUrl);

        if (!url) return null;

        try {
            // axios 인스턴스(인증/쿠키/토큰 설정 포함)로 blob 다운로드
            const res = await axios.get(url, { responseType: 'blob', withCredentials: true });
            const blob: Blob = res.data;
            const fileName = uf.name || `server-file-${Date.now()}`;
            const type = blob.type && blob.type !== '' ? blob.type : guessMimeByExt(fileName);
            return new File([blob], fileName, { type });
        } catch (e) {
            console.warn('기존 파일 다운로드 실패:', uf, e);
            return null;
        }
    };

    // 모든 업로드 항목(신규+서버)을 File 배열로 수집
    const collectAllFilesForUpload = async (files: UploadFile[] = []): Promise<File[]> => {
        const result: File[] = [];

        // 1) 서버 파일(= originFileObj 없음, response.isServerFile === true)
        const serverFilePromises = files.filter((f) => !(f as any).originFileObj && (f.response as any)?.isServerFile).map((f) => downloadServerUploadFileAsFile(f));

        const serverFiles = await Promise.all(serverFilePromises);
        serverFiles.forEach((f) => f && result.push(f));

        // 2) 신규 파일(= originFileObj 존재)
        files.forEach((f) => {
            const raw = (f as any).originFileObj as File | undefined;
            if (raw) result.push(raw);
        });

        return result;
    };

    // ✅ 서버 fileList → UploadFile[] 매핑
    const mapServerFilesToUploadFiles = (files?: ServerFile[]): UploadFile[] => {
        if (!files?.length) return [];
        const base = process.env.NEXT_PUBLIC_TDC_API_URL?.replace('/api/v1/TTA/cms', '') ?? '';
        return files.map((f) => {
            const fullUrl = `${base}${f.downloadUrl}`;
            return {
                uid: `server-${f.fileId}`,
                name: f.fileName,
                status: 'done',
                url: fullUrl,
                thumbUrl: fullUrl,
                type: f.fileType,
                response: { fileId: f.fileId, isServerFile: true, downloadUrl: fullUrl }, // ← 보강
            } as UploadFile;
        });
    };

    useEffect(() => {
        if (!data) return;
        reset({
            title: data.title ?? '',
            contents: data.content ?? '',
            files: mapServerFilesToUploadFiles(data.fileList), // ✅ 여기!
            isVisible: mapVisibleToLabel(data.displayYn),
            isHeaderFixed: mapFixedToLabel(data.potShowFlag),
        });

        setEditorContent(editorIdRef, data.content);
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

    // 등록/수정 요청
    const createNotice = async (form: FormValues) => {
        // 에디터 본문
        try {
            const DEXT5 = (window as any).DEXT5;
            if (DEXT5?.GetBodyValue) {
                form.contents = DEXT5.GetBodyValue(editorIdRef.current) || '';
            }
        } catch {}

        const fd = new FormData();
        fd.append('title', form.title ?? '');
        if (id) fd.append('boardId', id);
        fd.append('content', form.contents ?? '');
        fd.append('displayYn', toYn(form.isVisible));
        fd.append('potShowFlag', toYn(form.isHeaderFixed));
        fd.append('creator', userData?.username ?? '');
        fd.append('type', 'board');

        // // 신규 업로드만 첨부(기존 서버 파일은 originFileObj가 없음)
        // for (const f of form.files ?? []) {
        //     const raw = (f as any).originFileObj as File | undefined;
        //     if (raw) fd.append('attachFiles', raw, raw.name);
        // }
        // ✅ 기존 서버 파일 + 신규 파일 모두 File로 만들어 append
        const allFiles = await collectAllFilesForUpload(form.files);
        allFiles.forEach((file) => fd.append('attachFiles', file, file.name));

        const url = `${process.env.NEXT_PUBLIC_TDC_API_URL}/board/${!!id ? 'cmsNoticeUpdate' : 'cmsNoticeInsert'}`;
        await axios.post(url, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    };

    const onSubmit = async (form: FormValues) => {
        try {
            messageApi.open({ type: 'loading', content: '등록 중입니다…', duration: 0 });
            await createNotice(form);
            messageApi.destroy();
            message.success('등록이 완료되었습니다.');
            await queryClient.invalidateQueries({ queryKey: ['boardNotice'] });
            router.back();
        } catch (err: any) {
            messageApi.destroy();
            message.error(err?.response?.data?.message ?? '등록에 실패했습니다.');
            console.error(err);
        }
    };

    const handleDelete = async () => {
        const submitData = { ...(id && { boardId: Number(id) }) };
        messageApi.open({ type: 'loading', content: '처리중입니다.', duration: 0, key: 'msg' });
        try {
            const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/board/cmsNoticeDelete`;
            await axios.post(apiUrl, submitData);
            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: async () => {
                    await queryClient.invalidateQueries({ queryKey: ['boardNotice'] });
                    router.back();
                },
            });
        } catch {
            messageApi.open({ type: 'error', content: '에러. 다시 시도해주세요.', key: 'msg' });
        }
    };

    // ✅ Upload 미리보기: 서버 파일도 새 탭으로 열기
    const handlePreview = async (file: UploadFile) => {
        const url = file.url || (typeof file.thumbUrl === 'string' ? file.thumbUrl : undefined);
        if (url) window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}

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
                            onPreview={handlePreview} // ✅ 서버 파일도 미리보기/다운로드 가능
                            // itemRender 등을 써서 다운로드 아이콘/버튼 커스터마이즈도 가능
                        >
                            <Button width="w-[139px]" variant="allBlue" fontWeight="bold" className="cursor-pointer">
                                파일 선택
                            </Button>
                        </Upload>
                    )}
                />
            </FormField>

            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      //@ts-ignore
                      onDelete: handleDelete,
                  })
                : children}

            <NoticePreviewModalContent isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} />
        </form>
    );
};

export default FormSection;
