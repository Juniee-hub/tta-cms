'use client';

import LoadingDialog from '@/components/common/form/Loading';
import DEXT5Editor from '@/components/Dext5EditorWrapper';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import axios from '@/lib/axios';
import { uniqId } from '@/lib/functions';
import { PlusOutlined } from '@ant-design/icons';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ColorPicker, message, Modal, Upload, UploadFile, UploadProps } from 'antd';
import { RcFile } from 'antd/es/upload';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';

interface Props {
    children: React.ReactNode;
}

type FormValues = {
    active: '활성' | '비활성';
    color: string;
    content: string;
    // FilePicker가 RHF로 값을 올려줄 때 사용
    mainImage?: File | null;
    thumbnail?: File | null;
};
// 서버 파일 메타 확장
type ServerFile = UploadFile & {
    isServer?: boolean; // 서버에 이미 존재하는 파일 여부
    serverId?: number; // 서버 파일 PK
};

const ACTIVE_OPTIONS = {
    title: '활성여부',
    data: ['활성', '비활성'],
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

// 컴포넌트 파일 상단에 유틸 추가
const cssToHex = (input?: string): string => {
    if (!input) return '#000000';
    // 이미 hex면 그대로
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(input)) return input;

    // DOM을 이용해 어떤 CSS 색상이라도 rgb로 파싱
    const el = document.createElement('div');
    el.style.color = input;
    document.body.appendChild(el);
    const rgb = getComputedStyle(el).color; // "rgb(r, g, b)" 또는 "rgba(r, g, b, a)"
    document.body.removeChild(el);

    const m = rgb.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!m) return '#000000';

    const r = Number(m[1]).toString(16).padStart(2, '0');
    const g = Number(m[2]).toString(16).padStart(2, '0');
    const b = Number(m[3]).toString(16).padStart(2, '0');
    return `#${r}${g}${b}`;
};

const FormSection = ({ children }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const usePath = usePathname();
    const techFieldId = usePath?.split('/').slice(-1)[0];
    const router = useRouter();
    const queryClient = useQueryClient();

    const formRef = useRef<HTMLFormElement>(null);
    const editorContentsRef = useRef(`dext5-editor_contents${uniqId()}`);
    // RHF
    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
        setValue,
        watch,
    } = useForm<FormValues>({
        defaultValues: {
            active: '활성',
            color: '#000000',
            content: '',
            mainImage: null,
            thumbnail: null,
        },
    });

    const dataFetchEnable = !!techFieldId && !isNaN(Number(techFieldId));
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['tech-field', 'detail', techFieldId],
        queryFn: async () => {
            const res = await axios.get(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/areas/${techFieldId}`);
            return res.data.data;
        },
        enabled: dataFetchEnable,
    });

    // 상세 조회값 → RHF 초기화
    useEffect(() => {
        if (!rawData) return;
        reset({
            active: rawData.activeYn === 'Y' ? '활성' : '비활성',
            color: cssToHex(rawData.color) || '#000000', // ✅ 항상 hex로 주입
            content: rawData.contents ?? '',
            mainImage: null, // 서버의 기존 파일은 미선택 상태로 둠
            thumbnail: null, // 필요시 미리보기만 FilePicker 쪽에서 처리
        });
    }, [rawData, reset]);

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

    // ====== 삭제 ======
    const handleDelete = async () => {
        if (!techFieldId) return;

        try {
            messageApi.open({ type: 'loading', content: '삭제중입니다...', duration: 0, key: 'msg' });
            await axios.post(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/areas/delete-area/${techFieldId}`);

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['tech-field']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({ type: 'error', content: '삭제 중 오류가 발생했습니다.', key: 'msg' });
        }
    };

    // 제출
    const onSubmit: SubmitHandler<FormValues> = async (values) => {
        const editorContentsValue = (window as any).DEXT5?.getBodyValue(editorContentsRef.current);
        // 1) JSON 필드
        const payload = {
            activeYn: values.active === '활성' ? 'Y' : 'N',
            color: values.color,
            contents: editorContentsValue,
            ...(dataFetchEnable && { forumAreaNo: Number(techFieldId) }),
        };

        const fd = new FormData();
        fd.append('reqDTO', new Blob([JSON.stringify(payload)], { type: 'application/json' }));

        // Add dummy logo image file
        let dummyLogoBlob = new Blob([], { type: 'image/png' });
        if (logoFiles.length > 0) {
            //@ts-ignore
            dummyLogoBlob = new Blob([logoFiles[0]], { type: logoFiles[0]?.type || 'image/png' });
        }
        const dummyLogoFile = new File([dummyLogoBlob], 'dummy-logo.png', { type: 'image/png' });
        fd.append('keyImageFile', dummyLogoFile);

        // Add dummy attachment file
        let dummyAttachmentBlob = new Blob([], { type: 'image/png' });
        if (attaFiles.length > 0) {
            dummyAttachmentBlob = new Blob(
                //@ts-ignore
                attaFiles?.map((file) => file?.originFileObj),
                { type: attaFiles[0]?.type || 'application/pdf' }
            );
        }
        const dummyAttachmentFile = new File([dummyAttachmentBlob], 'dummy-thumbnail.png', { type: dummyAttachmentBlob.type });
        fd.append('thumbImageFile', dummyAttachmentFile);

        messageApi.open({ type: 'loading', content: '처리중입니다...', duration: 0, key: 'tech-msg' });
        try {
            const api = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/areas/${dataFetchEnable ? 'update-area' : 'create-area'}`;

            await axios.post(api, fd, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'tech-msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['tech-field']);
                    router.back();
                },
            });
        } catch (e) {
            console.error(e);
            messageApi.open({ type: 'error', content: '에러가 발생했습니다. 다시 시도해주세요.', key: 'tech-msg' });
        }
    };
    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
        FocusInitObjId: 'editor-focus-guard',
    };

    // ✅ 파일 검증
    const validateLogo = (file: RcFile, current: UploadFile[]): string | null => {
        const ext = extOf(file.name);
        if (!IMAGE_EXTS.includes(ext)) return '로고는 이미지 파일만 업로드 가능합니다.';
        // if (current.length >= 1) return '로고는 1개만 업로드 가능합니다.';
        if (mb(file.size) > MAX_FILE_MB_LOGO) return `로고 파일은 최대 ${MAX_FILE_MB_LOGO}MB 입니다.`;
        return null;
    };

    const validateAtta = (file: RcFile, current: UploadFile[]): string | null => {
        const ext = extOf(file.name);
        if (!ATTA_EXTS.includes(ext)) return `허용되지 않는 확장자: ${ext}`;
        if (mb(file.size) > MAX_FILE_MB_ATTA) return `첨부 1개 최대 ${MAX_FILE_MB_ATTA}MB 입니다.`;

        const nextTotal = current.reduce((s, f) => s + (f.size ?? 0), 0) + file.size;
        if (mb(nextTotal) > MAX_TOTAL_MB_ATTA) return `첨부 총 용량은 ${MAX_TOTAL_MB_ATTA}MB 를 초과할 수 없습니다.`;
        return null;
    };
    // ✅ 파일 상태 분리
    const [logoFiles, setLogoFiles] = useState<ServerFile[]>([]);
    const [attaFiles, setAttaFiles] = useState<ServerFile[]>([]);

    // ✅ 예시: 초기 로드 시 서버 첨부 불러오기 (rawData 등에서 받아왔다고 가정)
    useEffect(() => {
        if (rawData?.forumAreaKeyImageNm) {
            const url = new URL(rawData.forumAreaKeyImageApiPath, process.env.NEXT_PUBLIC_PORTAL_API_URL); // 상대경로면 base가 필요
            const segments = url.pathname.split('/').filter(Boolean);
            const filesIdx = segments.indexOf('files');
            const fileId = filesIdx >= 0 ? segments[filesIdx + 1] : undefined;
            setLogoFiles([
                {
                    uid: `logo-${fileId}`,
                    name: rawData.forumAreaKeyImageNm,
                    status: 'done',
                    url: `${process.env.NEXT_PUBLIC_PORTAL_API_URL}${rawData.forumAreaKeyImageApiPath.replace('/api/v1/cms', '')}`,
                    // size: rawData.logoFile.size,
                    // type: rawData.logoFile.contentType as any,
                    isServer: true,
                    // serverId: rawData.logoFile.id,
                },
            ]);
        }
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
                    url: `${process.env.NEXT_PUBLIC_PORTAL_API_URL}${rawData.forumAreaThumbImageApiPath.replace('/api/v1/cms', '')}`,
                    // size: rawData.logoFile.size,
                    // type: rawData.logoFile.contentType as any,
                    isServer: true,
                    // serverId: rawData.logoFile.id,
                },
            ]);
        }
    }, [rawData]);

    // ✅ antd Upload 핸들러
    const logoUploadProps: UploadProps = {
        accept: IMAGE_ACCEPT,
        multiple: false,
        maxCount: 1, // UI 차원의 제한
        listType: 'picture-circle',
        fileList: logoFiles,
        beforeUpload: (file) => {
            const error = validateAtta(file as RcFile, logoFiles);
            if (error) {
                messageApi.error(error);
                return Upload.LIST_IGNORE;
            }
            return false; // 자동 업로드 방지(목록만 추가)
        },
        onChange: ({ fileList }) => setLogoFiles(fileList as ServerFile[]),
        onRemove: async (file) => {
            // 서버 로고 삭제 API (엔드포인트 분리 권장)
            const f = file as any;
            if (f.isServer && f.serverId) {
                try {
                    await axios.delete(`/api/v1/logo/${f.serverId}`);
                    messageApi.success('서버 로고가 삭제되었습니다.');
                } catch {
                    messageApi.error('서버 로고 삭제 실패');
                    return false;
                }
            }
            return true;
        },
        onPreview: async (file) => {
            // 로고는 이미지 전용 → 모달 프리뷰
            const url = file.url || (file.originFileObj ? URL.createObjectURL(file.originFileObj) : '');
            if (url) {
                Modal.info({
                    title: file.name,
                    content: <img alt={file.name} src={url} style={{ width: '100%' }} />,
                    icon: null,
                    width: 700,
                    onOk: () => {
                        if (file.originFileObj) URL.revokeObjectURL(url);
                    },
                    okText: '확인',
                });
            }
        },
        showUploadList: { showPreviewIcon: true, showRemoveIcon: true, showDownloadIcon: false },
    };

    const thumbnailUploadProps: UploadProps = {
        accept: IMAGE_ACCEPT,
        multiple: false,
        maxCount: 1, // UI 차원의 제한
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
        <form id="techfield-form" ref={formRef} className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}

            {/* 활성여부 */}
            <FormField label={ACTIVE_OPTIONS.title} isRequired>
                <Controller
                    name="active"
                    control={control}
                    rules={{ required: '활성여부를 선택하세요.' }}
                    render={({ field }) => <RadioBox datas={ACTIVE_OPTIONS.data} name="active" checkedValue={field.value} onChange={(e) => field.onChange(e.target.value)} />}
                />
                {errors.active && <span className="ml-4 text-sm text-red-500">{errors.active.message}</span>}
            </FormField>

            {/* 색상 */}
            <FormField label="색상" isRequired>
                <Controller
                    name="color"
                    control={control}
                    rules={{
                        required: '색상을 선택하세요.',
                        validate: (v) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v || '') || '유효한 색상 코드를 입력하세요. 예) #0055FF',
                    }}
                    render={({ field: { value, onChange } }) => (
                        <ColorPicker
                            value={value || undefined} // RHF에는 '#RRGGBB'만 존재
                            format="hex"
                            showText
                            allowClear
                            onChange={(c) => onChange(c.toHexString())} // ✅ 항상 hex로 저장
                            onClear={() => onChange('')}
                        />
                    )}
                />
                {errors.color && <span className="ml-4 text-sm text-red-500">{errors.color.message}</span>}
            </FormField>

            {/* 내용 */}
            <FormField label="내용" isRequired>
                <div className={'w-full'}>
                    <Controller name="content" control={control} render={({ field }) => <DEXT5Editor id={editorContentsRef.current} config={config} readOnly={false} />} />
                </div>
                {errors.content && <span className="ml-4 text-sm text-red-500">{errors.content.message}</span>}
            </FormField>

            {/* 대표 이미지 */}
            <FormField label="대표 이미지 등록">
                <Upload {...logoUploadProps}>{uploadButton}</Upload>
            </FormField>

            {/* 썸네일 */}
            <FormField label="썸네일 등록">
                <Upload {...thumbnailUploadProps}>{uploadButton}</Upload>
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
