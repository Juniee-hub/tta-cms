'use client';

import LoadingDialog from '@/components/common/form/Loading';
import DEXT5Editor from '@/components/Dext5EditorWrapper';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { IS_HEADER_FIXED, IS_VISIBLE } from '@/lib/data/common/dropdown';
import { uniqId } from '@/lib/functions';
import { PlusOutlined } from '@ant-design/icons';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Modal, Upload, UploadFile, UploadProps } from 'antd';
import { RcFile } from 'antd/es/upload';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

interface Props {
    children: React.ReactNode;
    state: string; // 'update' | 'create' 등
}

type FormValues = {
    title: string;
    isVisible: string; // 예: 'Y' | 'N' (IS_VISIBLE의 value와 동일 타입)
    isHeaderFixed: string; // 예: 'Y' | 'N'
    content: string;
    files: File[]; // 다중 첨부 가정
};
// 서버 파일 메타 확장
type ServerFile = UploadFile & {
    isServer?: boolean; // 서버에 이미 존재하는 파일 여부
    serverId?: number; // 서버 파일 PK
};

const MAX_FILE_MB_LOGO = 5; // 로고는 5MB 권장
const MAX_FILE_MB_ATTA = 10; // 첨부 1개 최대 10MB
const MAX_TOTAL_MB_ATTA = 50; // 첨부 전체 합 50MB
const IMAGE_EXTS = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg'];
const IMAGE_ACCEPT = IMAGE_EXTS.join(',');

const ATTA_EXTS = ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx', '.png', '.jpg', '.jpeg', '.gif'];
const ATTA_ACCEPT = ATTA_EXTS.join(',');

function extOf(name: string) {
    const i = name.lastIndexOf('.');
    return i >= 0 ? name.slice(i).toLowerCase() : '';
}

function mb(bytes?: number) {
    return bytes ? bytes / (1024 * 1024) : 0;
}

const FormSection = ({ children, state }: Props) => {
    const isUpdate = state === 'update';
    const today = new Date().toISOString().split('T')[0];

    const [messageApi, contextHolder] = message.useMessage();
    const usePath = usePathname();
    const techFieldId = usePath?.split('/').slice(-1)[0];
    const router = useRouter();
    const queryClient = useQueryClient();

    const editorContentsRef = useRef(`dext5-editor_contents${uniqId()}`);

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<FormValues>({
        defaultValues: {
            title: '',
            isVisible: '',
            isHeaderFixed: '',
            content: '',
            files: [],
        },
        mode: 'onSubmit',
    });

    // 제출 핸들러: values를 FormData로 직렬화하는 예시
    const onSubmit = (values: FormValues) => {
        const editorContentsValue = (window as any).DEXT5?.getBodyValue(editorContentsRef.current);
        // values 확인
        const submitData = { ...values, content: editorContentsValue };
        console.log('submitData--->', submitData);

        // 서버 업로드용 FormData 구성 예시
        const formData = new FormData();
        formData.append('title', values.title);
        formData.append('isVisible', values.isVisible);
        formData.append('isHeaderFixed', values.isHeaderFixed);
        formData.append('content', values.content);

        if (values.files?.length) {
            values.files.forEach((file) => formData.append('files', file));
        }

        // TODO: axios.post('/api/boards', formData) 등으로 전송
        // axios.post('/api', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
    };

    const dataFetchEnable = !!techFieldId && !isNaN(Number(techFieldId));
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['tech-field', 'detail', techFieldId],
        queryFn: async () => {
            const res = await axios.get(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/boards/${techFieldId}`);
            return res.data.data;
        },
        enabled: dataFetchEnable,
    });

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
        setEditorContent(editorContentsRef, rawData?.contents);
    }, [rawData?.contents, isContentSet, setEditorContent]);
    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
        FocusInitObjId: 'editor-focus-guard',
    };

    // ====== 삭제 ======
    const handleDelete = async () => {
        if (!techFieldId) return;

        try {
            messageApi.open({ type: 'loading', content: '삭제중입니다...', duration: 0, key: 'msg' });
            await axios.post(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/boards/delete-board/${techFieldId}`);

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['board']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({ type: 'error', content: '삭제 중 오류가 발생했습니다.', key: 'msg' });
        }
    };

    const validateAtta = (file: RcFile, current: UploadFile[]): string | null => {
        const ext = extOf(file.name);
        if (!ATTA_EXTS.includes(ext)) return `허용되지 않는 확장자: ${ext}`;
        if (mb(file.size) > MAX_FILE_MB_ATTA) return `첨부 1개 최대 ${MAX_FILE_MB_ATTA}MB 입니다.`;

        const nextTotal = current.reduce((s, f) => s + (f.size ?? 0), 0) + file.size;
        if (mb(nextTotal) > MAX_TOTAL_MB_ATTA) return `첨부 총 용량은 ${MAX_TOTAL_MB_ATTA}MB 를 초과할 수 없습니다.`;
        return null;
    };
    // ✅ 파일 상태
    const [attaFiles, setAttaFiles] = useState<ServerFile[]>([]);

    // ✅ 예시: 초기 로드 시 서버 첨부 불러오기 (rawData 등에서 받아왔다고 가정)
    useEffect(() => {
        if (rawData?.forumAreaThumbImageNm) {
            const url = new URL(rawData.forumAreaThumbImageApiPath, process.env.NEXT_PUBLIC_PORTAL_API_URL); // 상대경로면 base가 필요
            const segments = url.pathname.split('/').filter(Boolean);
            const filesIdx = segments.indexOf('files');
            const fileId = filesIdx >= 0 ? segments[filesIdx + 1] : undefined;
            setAttaFiles([
                {
                    uid: `logo-${fileId}`,
                    name: rawData.forumAreaThumbImageNm,
                    status: 'done',
                    url: rawData.forumAreaThumbImageApiPath,
                    // size: rawData.logoFile.size,
                    // type: rawData.logoFile.contentType as any,
                    isServer: true,
                    // serverId: rawData.logoFile.id,
                },
            ]);
        }
    }, [rawData]);

    const uploadProps: UploadProps = {
        accept: ATTA_ACCEPT,
        multiple: true,
        maxCount: 10, // UI 차원의 제한
        listType: 'picture-circle',
        fileList: attaFiles,
        beforeUpload: (file) => {
            const error = validateAtta(file as RcFile, attaFiles);
            if (error) {
                messageApi.error(error);
                return Upload.LIST_IGNORE;
            }
            return false;
        },
        onChange: ({ fileList }) => setAttaFiles(fileList as ServerFile[]),
        onRemove: async (file) => {
            const f = file as any;
            if (f.isServer && f.serverId) {
                try {
                    await axios.delete(`/api/v1/attachments/${f.serverId}`); // 첨부 전용 엔드포인트
                    messageApi.success('서버 첨부가 삭제되었습니다.');
                } catch {
                    messageApi.error('서버 첨부 삭제 실패');
                    return false;
                }
            }
            return true;
        },
        onPreview: async (file) => {
            const isImage = /\.(png|jpe?g|gif|webp|svg)$/i.test(file.name);
            if (file.url) {
                if (isImage) {
                    Modal.info({ title: file.name, content: <img alt={file.name} src={file.url} style={{ width: '100%' }} />, icon: null, width: 800 });
                } else {
                    window.open(file.url, '_blank', 'noopener,noreferrer');
                }
            } else if (file.originFileObj && isImage) {
                const url = URL.createObjectURL(file.originFileObj);
                Modal.info({
                    title: file.name,
                    content: <img alt={file.name} src={url} style={{ width: '100%' }} />,
                    icon: null,
                    width: 800,
                    onOk: () => URL.revokeObjectURL(url),
                    okText: '확인',
                });
            }
        },
        showUploadList: { showPreviewIcon: true, showRemoveIcon: true, showDownloadIcon: false },
    };

    const uploadButton = (
        <button style={{ border: 0, background: 'none' }} type="button">
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>Upload</div>
        </button>
    );

    if (isLoading && dataFetchEnable) {
        return (
            <>
                <LoadingDialog isLoading={true} />
            </>
        );
    }

    return (
        <form id="board-form" className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
            {isUpdate && (
                <FormField label="작성자">
                    <p className="place-content-center">홍길동</p>
                </FormField>
            )}

            <FormField label="등록일">
                <p className="place-content-center">{today}</p>
            </FormField>

            {/* 제목 */}
            <FormField label="제목" isRequired>
                <Controller
                    name="title"
                    control={control}
                    rules={{ required: '제목을 입력하세요.' }}
                    render={({ field }) => (
                        <>
                            <Input {...field} placeholder="제목 입력란입니다." />
                            {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title.message}</p>}
                        </>
                    )}
                />
            </FormField>

            {/* 표출 여부 */}
            <FormField label="표출 여부" isRequired>
                <Controller
                    name="isVisible"
                    control={control}
                    rules={{ required: '표출 여부를 선택하세요.' }}
                    render={({ field }) => (
                        <>
                            <RadioBox
                                name="isVisible"
                                datas={IS_VISIBLE}
                                checkedValue={field.value}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    field.onChange(e.target.value);
                                }}
                            />
                            {errors.isVisible && <p className="mt-1 text-xs text-red-600">{errors.isVisible.message}</p>}
                        </>
                    )}
                />
            </FormField>

            {/* 상단 고정 */}
            <FormField label="상단 고정" isRequired>
                <Controller
                    name="isHeaderFixed"
                    control={control}
                    rules={{ required: '상단 고정 여부를 선택하세요.' }}
                    render={({ field }) => (
                        <>
                            <RadioBox
                                name="isHeaderFixed"
                                datas={IS_HEADER_FIXED}
                                checkedValue={field.value}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    field.onChange(e.target.value);
                                }}
                            />
                            {errors.isHeaderFixed && <p className="mt-1 text-xs text-red-600">{errors.isHeaderFixed.message}</p>}
                        </>
                    )}
                />
            </FormField>

            {/* 내용 */}
            <FormField label="내용" isRequired>
                <div className={'w-full'}>
                    <Controller name="content" control={control} render={({ field }) => <DEXT5Editor id={editorContentsRef.current} config={config} readOnly={false} />} />
                </div>
            </FormField>

            {/* 첨부파일 */}
            <FormField label="첨부파일">
                <Upload {...uploadProps}>{uploadButton}</Upload>
            </FormField>

            {/* 하위 액션 버튼 등 */}
            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      // @ts-ignore
                      onDelete: handleDelete,
                  })
                : children}
        </form>
    );
};

export default FormSection;
