'use client';

import LoadingDialog from '@/components/common/form/Loading';
import DEXT5Editor from '@/components/Dext5EditorWrapper';
import axios from '@/lib/axios';
import { uniqId } from '@/lib/functions';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { DatePicker, Input, message, Radio, Upload } from 'antd';
import type { UploadFile } from 'antd/es/upload/interface';
import dayjs, { Dayjs } from 'dayjs';
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';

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
    files: UploadFile[]; // 기존+신규 섞여서 관리 (originFileObj 유무로 신규 판단)
    deletedAttachment: number[]; // ✅ 기존 첨부 중 삭제한 항목의 ID 목록
};

const TableSection = ({ boardType, id = '' }: Params) => {
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();
    const router = useRouter();

    const {
        control,
        handleSubmit,
        reset,
        setValue,
        getValues, // ✅ onRemove에서 deletedAttachment 읽을 때 사용
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        defaultValues: {
            fixedTop: 'false',
            exposed: 'true',
            title: '',
            date: dayjs(),
            content: '',
            files: [],
            deletedAttachment: [], // ✅ 초기화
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

        // ✅ 기존 첨부를 UploadFile[]로 매핑
        const existingFiles: UploadFile[] = (rawData.attachments ?? []).map((att: any) => ({
            uid: `existing-${att.id}`, // ← 나중에 id 추출용
            name: att.filename,
            status: 'done',
            // url: 넣지 않음! (기본 앵커 클릭 방지)
            // 필요 시 썸네일만 쓰고 싶다면 thumbUrl 정도만 사용
        }));

        reset({
            fixedTop: (rawData.isFixed?.toString?.() ?? 'false') as 'true' | 'false',
            exposed: (rawData.isExposed?.toString?.() ?? 'true') as 'true' | 'false',
            title: rawData.title ?? '',
            // createdAt/updatedAt을 우선 사용, 없으면 regDate fallback
            date: rawData.createdAt ? dayjs(rawData.createdAt) : rawData.regDate ? dayjs(rawData.regDate) : dayjs(),
            content: rawData.content ?? '',
            files: existingFiles, // ✅ 기존 첨부 표시
            deletedAttachment: [], // ✅ 초기화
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

        // ✅ 신규 파일만 전송 (originFileObj가 있는 경우)
        (values.files || []).forEach((f) => {
            // if (f.originFileObj) formData.append('attachment[]', f.originFileObj as File);
            if (f.originFileObj) formData.append('attachment', f.originFileObj as File);
        });

        // ✅ 삭제된 기존 첨부 ID 배열 전송
        //  - 백엔드가 배열 파라미터를 원한다면 'deletedAttachment[]' 형태로 반복 append 하세요.
        //  - 여기서는 JSON 문자열로 전달합니다.
        if (values.deletedAttachment.length > 0) {
            const deleted = values.deletedAttachment ?? [];
            //@ts-ignore
            formData.append('deletedAttachment', deleted);
        }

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
                    router.back();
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
                        render={({ field }) => {
                            const handleChange = ({ fileList }: { fileList: UploadFile[] }) => {
                                console.log('fileList:', fileList);
                                field.onChange(fileList);
                            };
                            const fileApiBase = process.env.NEXT_PUBLIC_BPT_API_URL || process.env.NEXT_PUBLIC_BASE_URL || '';
                            const fileBase = fileApiBase.replace('/api-admin/v1', '');

                            const parseFilename = (disp?: string, fallback = 'download') => {
                                if (!disp) return fallback;
                                const m = /filename\*=UTF-8''([^;]+)|filename=\"?([^\";]+)\"?/i.exec(disp);
                                const raw = m?.[1] || m?.[2];
                                try {
                                    return raw ? decodeURIComponent(raw) : fallback;
                                } catch {
                                    return raw || fallback;
                                }
                            };

                            const fetchExistingAsBlob = async (file: UploadFile) => {
                                // 기존 첨부 id 추출
                                let attachmentId: number | null = null;
                                if (typeof file.uid === 'string' && file.uid.startsWith('existing-')) {
                                    const n = Number(file.uid.replace('existing-', ''));
                                    if (!Number.isNaN(n)) attachmentId = n;
                                }
                                if (attachmentId == null) {
                                    message.warning('첨부파일 정보를 찾을 수 없습니다.');
                                    throw new Error('no-attachment-id');
                                }
                                const articleId = id;
                                const apiUrl = `${fileBase}/files/BOARD/${articleId}/${attachmentId}`;
                                const resp = await axios.get(apiUrl, { responseType: 'blob' });

                                const contentType = resp.headers?.['content-type'] || 'application/octet-stream';
                                const filename = parseFilename(resp.headers?.['content-disposition'], file.name || 'download');

                                // content-type을 명시한 Blob 생성
                                const blob = new Blob([resp.data], { type: contentType });
                                return { blob, filename };
                            };

                            const previewLocalOrOpen = (file: UploadFile) => {
                                // 로컬 신규 파일
                                if (file.originFileObj) {
                                    const blobUrl = URL.createObjectURL(file.originFileObj as File);
                                    window.open(blobUrl, '_blank');
                                    setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
                                    return true;
                                }
                                return false;
                            };
                            // ✅ 미리보기: 이미지/PDF는 새 탭, 그 외는 다운로드로 우회
                            const handlePreview = async (file: UploadFile) => {
                                // 신규 파일은 로컬로 미리보기
                                if (previewLocalOrOpen(file)) return;

                                try {
                                    const { blob, filename } = await fetchExistingAsBlob(file);
                                    const type = blob.type || '';
                                    if (type.startsWith('image/') || type === 'application/pdf' || type.startsWith('text/')) {
                                        const blobUrl = URL.createObjectURL(blob);
                                        window.open(blobUrl, '_blank');
                                        setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
                                    } else {
                                        // 미리보기 부적합 → 다운로드
                                        const blobUrl = URL.createObjectURL(blob);
                                        const a = document.createElement('a');
                                        a.href = blobUrl;
                                        a.download = filename; // ← 확장자 보존
                                        document.body.appendChild(a);
                                        a.click();
                                        a.remove();
                                        setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
                                    }
                                } catch (e) {
                                    message.error('첨부파일을 불러오지 못했습니다.');
                                    console.error(e);
                                }
                            };

                            // ✅ 다운로드: 항상 파일명 지정해서 저장
                            const handleDownload = async (file: UploadFile) => {
                                try {
                                    // 신규 파일 다운로드
                                    if (file.originFileObj) {
                                        const blobUrl = URL.createObjectURL(file.originFileObj as File);
                                        const a = document.createElement('a');
                                        a.href = blobUrl;
                                        a.download = file.name || 'download'; // ← 로컬 파일명 사용
                                        document.body.appendChild(a);
                                        a.click();
                                        a.remove();
                                        setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
                                        return;
                                    }

                                    // 기존 파일 다운로드
                                    const { blob, filename } = await fetchExistingAsBlob(file);
                                    const blobUrl = URL.createObjectURL(blob);
                                    const a = document.createElement('a');
                                    a.href = blobUrl;
                                    a.download = filename; // ← 서버가 준 이름/확장자 유지
                                    document.body.appendChild(a);
                                    a.click();
                                    a.remove();
                                    setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
                                } catch (e) {
                                    message.error('첨부파일을 불러오지 못했습니다.');
                                    console.error(e);
                                }
                            };

                            const handleRemove = (file: UploadFile) => {
                                // ✅ 기존 첨부인지 확인
                                if (typeof file.uid === 'string' && file.uid.startsWith('existing-')) {
                                    const idStr = file.uid.replace('existing-', '');
                                    const idNum = Number(idStr);
                                    if (!Number.isNaN(idNum)) {
                                        const current = getValues('deletedAttachment') || [];
                                        if (!current.includes(idNum)) {
                                            setValue('deletedAttachment', [...current, idNum], { shouldDirty: true });
                                        }
                                    }
                                }
                                // 파일 리스트에서 제거
                                const next = (field.value || []).filter((f) => f.uid !== file.uid);
                                field.onChange(next);

                                // antd의 기본 제거 동작은 막고(컨트롤드 모드), 우리가 상태 갱신으로 반영
                                return false;
                            };

                            return (
                                <Upload
                                    beforeUpload={() => false}
                                    fileList={field.value}
                                    onChange={handleChange}
                                    onRemove={handleRemove}
                                    onPreview={handlePreview} // ✅ 분리
                                    onDownload={handleDownload} // ✅ 분리
                                    maxCount={10}
                                    listType="text"
                                >
                                    <button type="button" className="flex h-[44px] items-center gap-5 rounded-[5px] border border-solid border-[#256ef4] bg-[#ecf2fe] px-10">
                                        <p className="text-center text-[15px] font-bold leading-[10%] text-[#0b50d0]">파일선택</p>
                                    </button>
                                </Upload>
                            );
                        }}
                    />
                </div>
            </div>
        </form>
    );
};

export default TableSection;
