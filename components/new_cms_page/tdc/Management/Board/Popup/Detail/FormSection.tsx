'use client';

import DEXT5Editor from '@/components/Dext5EditorWrapper';
import FormField from '@/components/new_cms/common/form/FormField';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { uniqId } from '@/lib/functions';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Upload } from 'antd';
import type { UploadFile } from 'antd/es/upload/interface';
import { useParams, useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import NoticePreviewModalContent from './PopupPreviewModalContent';

interface Props {
    children: React.ReactNode;
    state?: string;
}
type FormValues = {
    title: string;
    contents: string; // DEXT5 본문 HTML
    files: UploadFile<any>[]; // antd Upload fileList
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
    const queryClient = useQueryClient();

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
        },
    });

    // 상세 조회(수정 모드일 때만)
    const { data, isLoading } = useQuery({
        queryKey: ['boardPopup', id],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/board/popupDetailes`, { params: { popupId: id } });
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
        const url =
            (typeof uf.url === 'string' && uf.url) || (typeof uf.thumbUrl === 'string' && uf.thumbUrl) || (typeof (uf.response as any)?.downloadUrl === 'string' && (uf.response as any).downloadUrl);

        if (!url) return null;

        try {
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
            title: data.title ?? data.koTitle ?? '',
            contents: data.content ?? '',
            files: mapServerFilesToUploadFiles(data.attachFiles), // ✅ 여기!
        });

        setEditorContent(editorIdRef, data.content);
    }, [data, reset]);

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
        if (id) {
            fd.append('popupId', id);
        }
        fd.append('content', form.contents ?? '');
        fd.append('type', 'popup');

        //  생성자 필요 시 세팅(토큰/프로필에서 가져오기)
        fd.append('creator', userData?.username ?? '');

        // ✅ 기존 서버 파일 + 신규 파일 모두 File로 만들어 append
        const allFiles = await collectAllFilesForUpload(form.files);
        allFiles.forEach((file) => fd.append('attachFiles', file, file.name));

        // 3) 요청
        const url = `${process.env.NEXT_PUBLIC_TDC_API_URL}/board/${!!id ? 'popupUpdate' : 'popupInsert'}`;

        await axios.post(url, fd, {
            headers: { 'Content-Type': 'multipart/form-data' },
            // timeout 등 필요 시 추가
        });
    };

    const onSubmit = async (form: FormValues) => {
        // const submitData = { ...data, contents: data.contents };
        // console.log('onSubmit:', data);

        try {
            messageApi.open({ type: 'loading', content: '등록 중입니다…', duration: 0 });
            await createNotice(form);
            messageApi.destroy();
            message.success('등록이 완료되었습니다.');
            await queryClient.invalidateQueries({ queryKey: ['boardPopup'] });
            router.back();
        } catch (err: any) {
            messageApi.destroy();
            message.error(err?.response?.data?.message ?? '등록에 실패했습니다.');
            console.error(err);
        }
    };

    const handleDelete = async () => {
        const submitData = {
            ...(id && { popupId: Number(id) }),
            // isDel: 'Y',
        };

        messageApi.open({
            type: 'loading',
            content: '처리중입니다.',
            duration: 0,
            key: 'msg',
        });
        try {
            const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/board/popupDelete`;
            await axios.post(apiUrl, submitData);
            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: async () => {
                    await queryClient.invalidateQueries({ queryKey: ['boardPopup'] });
                    router.back();
                },
            });
        } catch (error) {
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
        }
    };

    // ✅ Upload 미리보기: 서버 파일도 새 탭으로 열기
    const handlePreview = async (file: UploadFile) => {
        console.log('handlePreview file--->', file);
        const url = file.url || (typeof file.thumbUrl === 'string' ? file.thumbUrl : undefined);
        console.log('url--->', url);
        if (url) window.open(url, '_blank', 'noopener,noreferrer');
    };

    // DEXT5 설정
    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
        FocusInitObjId: 'editor-focus-guard',
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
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

            <FormField label="내용">
                <div className={'w-full'}>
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

            {isUpdate && (
                <>
                    <FormField label="작성자">
                        <p className="place-content-center">{data?.creator}</p>
                    </FormField>
                    <FormField label="등록일">
                        <p className="place-content-center">{today}</p>
                    </FormField>
                </>
            )}
            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      //@ts-ignore
                      onDelete: handleDelete, // 여기서 props 주입
                  })
                : children}
            <NoticePreviewModalContent isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} />
        </form>
    );
};

export default FormSection;
