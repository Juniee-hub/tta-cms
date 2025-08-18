'use client';

import DEXT5Editor from '@/components/Dext5EditorWrapper';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import FormField from '@/components/new_cms/common/form/FormField';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import SubField from '@/components/new_cms/common/form/FormSubField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import TextArea from '@/components/ui/new-cms/Textarea';
import axios from '@/lib/axios';
import { SCOPE_DROPDOWN_ITEMS, TECH_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';
import { uniqId } from '@/lib/functions';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Modal, Select, Upload, UploadFile, UploadProps } from 'antd';
import { RcFile } from 'antd/es/upload';
import dayjs from 'dayjs';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';

type FormValues = {
    visible: '노출' | '비노출' | '';
    org: string;
    forumName: string;
    tech: string;
    scope: string;
    purpose: string;
    foundationDate: Date | null;
    organizationChart: string;
    representativeRole: string;
    mainRole: string;
    standardizationProcedure: string;
    mainStandard: string;
    meetingEntity: string;
    participationQualification: string;
    mainMember: string;
    mouStatus: string;
    specialFeatures: string;
    officeHomepage: string;
    officeManager: string;
    office: string;
    officeAddress: string;
    officePhone: string;
    officeEmail: string;
};

interface Props {
    children: React.ReactNode;
    defaultValues?: Partial<FormValues>;
}

const VISIBLE = {
    title: '포럼관리 노출 여부',
    data: ['노출', '비노출'],
} as const;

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

// MIME은 브라우저별로 비어있을 수 있으므로 보조로 사용
const ACCEPT_MIME = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'image/png',
    'image/jpeg',
    'image/gif',
];

function extOf(name: string) {
    const i = name.lastIndexOf('.');
    return i >= 0 ? name.slice(i).toLowerCase() : '';
}

function mb(bytes?: number) {
    return bytes ? bytes / (1024 * 1024) : 0;
}

const FormSection = ({ children, defaultValues }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const usePath = usePathname();
    const forumId = usePath?.split('/').slice(-1)[0];
    const router = useRouter();
    const queryClient = useQueryClient();

    const editorOrganizationRef = useRef(`dext5-editor_organization${uniqId()}`);
    const editorStandardizationProcedureRef = useRef(`dext5-editor_standardizationProcedure${uniqId()}`);

    const {
        control,
        handleSubmit,
        getValues,
        formState: { errors },
        reset,
    } = useForm<FormValues>({
        defaultValues: {
            visible: '',
            org: '',
            forumName: '',
            tech: '',
            scope: '',
            purpose: '',
            foundationDate: null,
            organizationChart: '',
            representativeRole: '',
            mainRole: '',
            standardizationProcedure: '',
            mainStandard: '',
            meetingEntity: '',
            participationQualification: '',
            mainMember: '',
            mouStatus: '',
            specialFeatures: '',
            officeHomepage: '',
            officeManager: '',
            office: '',
            officeAddress: '',
            officePhone: '',
            officeEmail: '',
            ...defaultValues,
        },
    });

    // create,update 확인하여 react-query enable 처리
    const dataFetchEnable = !!forumId && !isNaN(Number(forumId));
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['forum-board', 'detail', forumId],
        queryFn: async () => {
            try {
                const response = await axios(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/infos/${forumId}`);
                return await response.data.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        enabled: dataFetchEnable,
    });

    const { data: filterData, isLoading: filterIsLoading } = useQuery({
        queryKey: ['forum-news', 'filter'],
        queryFn: async () => {
            const response = await axios(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/infos/form-filters`);
            return await response.data.data;
        },
        staleTime: 1000 * 60 * 60 * 24, // 24시간
        gcTime: 1000 * 60 * 60 * 24 * 7, // 7일
    });

    // rawData 로딩 후 RHF 값 세팅
    useEffect(() => {
        if (rawData) {
            reset({
                visible: rawData.dispYn === 'Y' ? '노출' : '비노출',
                org: rawData.forumName ?? '',
                forumName: rawData.forumFormalName ?? '',
                tech: TECH_DROPDOWN_ITEMS[rawData.forumAreaNo] ?? '',
                scope: rawData.forumRegion ?? '',
                purpose: rawData.forumEstablishGoal ?? '',
                foundationDate: rawData.forumEstablishYear ? dayjs(rawData.forumEstablishYear, 'YYYY.MM.DD').toDate() : null,
                organizationChart: rawData.forumOrganizationChart ?? '',
                representativeRole: rawData.forumRole ?? '',
                mainRole: rawData.forumKeyRole ?? '',
                standardizationProcedure: rawData.forumStandardContents ?? '',
                mainStandard: rawData.forumPrimeStandard ?? '',
                meetingEntity: rawData.forumConference ?? '',
                participationQualification: rawData.forumConferenceEnter ?? '',
                mainMember: rawData.forumMembership ?? '',
                mouStatus: rawData.forumMou ?? '',
                specialFeatures: rawData.forumIssue ?? '',
                officeHomepage: rawData.forumHomepage ?? '',
                officeManager: rawData.forumManager ?? '',
                office: rawData.forumSecretariat ?? '',
                officeAddress: rawData.forumAddress ?? '',
                officePhone: rawData.forumPhone ?? '',
                officeEmail: rawData.forumEmail ?? '',
            });
        }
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
        setEditorContent(editorOrganizationRef, rawData?.forumOrganizationChart);
    }, [rawData?.forumOrganizationChart, isContentSet]);

    useEffect(() => {
        setEditorContent(editorStandardizationProcedureRef, rawData?.forumStandardContents);
    }, [rawData?.forumStandardContents, isContentSet]);

    // label 표시는 현재 값이 '선택'이면 라벨 그대로, 아니면 값 표시
    const labelText = (fallback: string, value?: string) => (value && value !== '선택' ? value : fallback);

    const onSubmit: SubmitHandler<FormValues> = async (values, event) => {
        console.log('RHF Values:', values);
        console.log('Files:', { logoFiles, attaFiles });

        const editorStandardizationProcedureValue = (window as any).DEXT5?.getBodyValue(editorStandardizationProcedureRef.current);
        const editorOrganizationValue = (window as any).DEXT5?.getBodyValue(editorOrganizationRef.current);

        const formData = new FormData();
        const reqDto = {
            dispYn: values.visible === '노출' ? 'Y' : 'N',
            ...(forumId && { forumInfoNo: Number(forumId) }),
            forumName: values.org,
            forumFormalName: values.forumName,
            forumAreaNo: TECH_DROPDOWN_ITEMS.findIndex((item) => item === values.tech),
            forumRegion: values.scope,
            forumEstablishGoal: values.purpose,
            forumEstablishYear: values.foundationDate ? dayjs(values.foundationDate).format('YYYY.MM.DD') : dayjs().format('YYYY.MM.DD'),
            forumOrganizationChart: editorOrganizationValue || '',
            forumRole: values.representativeRole,
            forumKeyRole: values.mainRole,
            forumStandardContents: editorStandardizationProcedureValue || '',
            forumPrimeStandard: values.mainStandard,
            forumConference: values.meetingEntity,
            forumConferenceEnter: values.participationQualification,
            forumMembership: values.mainMember,
            forumMou: values.mouStatus,
            forumIssue: values.specialFeatures,
            forumHomepage: values.officeHomepage,
            forumManager: values.officeManager,
            forumSecretariat: values.office,
            forumAddress: values.officeAddress,
            forumPhone: values.officePhone,
            forumEmail: values.officeEmail,
        };

        //@ts-ignore
        formData.append('reqDTO', new Blob([JSON.stringify(reqDto)], { type: 'application/json' }));

        // Add dummy logo image file
        let dummyLogoBlob = new Blob([], { type: 'image/png' });
        if (logoFiles.length > 0) {
            //@ts-ignore
            dummyLogoBlob = new Blob([logoFiles[0]], { type: logoFiles[0]?.type || 'image/png' });
        }
        const dummyLogoFile = new File([dummyLogoBlob], 'dummy-logo.png', { type: 'image/png' });
        formData.append('logoImageFile', dummyLogoFile);

        // Add dummy attachment file
        let dummyAttachmentBlob = new Blob([], { type: 'application/pdf' });
        if (attaFiles.length > 0) {
            dummyAttachmentBlob = new Blob(
                //@ts-ignore
                attaFiles?.map((file) => file?.originFileObj),
                { type: attaFiles[0]?.type || 'application/pdf' }
            );
        }
        const dummyAttachmentFile = new File([dummyAttachmentBlob], 'dummy-attachment.pdf', { type: 'application/pdf' });
        formData.append('attaFile', dummyAttachmentFile);

        const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/infos/${dataFetchEnable ? 'update-info' : 'create-info'}`;

        setIsSubmitting(true);
        messageApi.open({
            type: 'loading',
            content: '처리중입니다.',
            duration: 0,
            key: 'msg',
        });

        try {
            await axios.post(apiUrl, formData);
            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['forum-board']);
                    router.back();
                },
            });
        } catch (error) {
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }

        // if (onSubmit) {
        //     // onSubmit(values, { logoImage, attachments });
        // } else {
        //     // 기본 동작: 콘솔 확인
        //     console.log('RHF Values:', values);
        //     console.log('Files:', { logoImage, attachments });
        // }
    };

    const handleDelete = async () => {
        if (!forumId) return;

        try {
            messageApi.open({
                type: 'loading',
                content: '삭제중입니다...',
                duration: 0,
                key: 'msg',
            });

            await axios.post(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/infos/delete-info/${forumId}`);

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['forum-board']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '삭제 중 오류가 발생했습니다.',
                key: 'msg',
            });
        }
    };

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
        FocusInitObjId: 'editor-focus-guard',
    };

    //@Memo : 첨부파일 관련
    // ✅ 파일 상태 분리
    const [logoFiles, setLogoFiles] = useState<ServerFile[]>([]);
    const [attaFiles, setAttaFiles] = useState<ServerFile[]>([]);

    const [preview, setPreview] = useState<{ open: boolean; url?: string; name?: string }>({
        open: false,
    });

    // ✅ 예시: 초기 로드 시 서버 첨부 불러오기 (rawData 등에서 받아왔다고 가정)
    useEffect(() => {
        // 예시: rawData.logoFile, rawData.attachments 를 받았다고 가정
        if (rawData?.logoFile) {
            setLogoFiles([
                {
                    uid: `logo-${rawData.logoFile.id}`,
                    name: rawData.logoFile.name,
                    status: 'done',
                    url: rawData.logoFile.url,
                    size: rawData.logoFile.size,
                    type: rawData.logoFile.contentType as any,
                    isServer: true,
                    serverId: rawData.logoFile.id,
                },
            ]);
        }
        if (rawData?.attachments?.length) {
            setAttaFiles(
                rawData.attachments.map((f: any) => ({
                    uid: `atta-${f.id}`,
                    name: f.name,
                    status: 'done',
                    url: f.url,
                    size: f.size,
                    type: f.contentType as any,
                    isServer: true,
                    serverId: f.id,
                }))
            );
        }
    }, [rawData]);

    // ✅ 파일 검증
    const validateLogo = (file: RcFile, current: UploadFile[]): string | null => {
        const ext = extOf(file.name);
        if (!IMAGE_EXTS.includes(ext)) return '로고는 이미지 파일만 업로드 가능합니다.';
        if (current.length >= 1) return '로고는 1개만 업로드 가능합니다.';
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

    // ✅ antd Upload 핸들러
    const logoUploadProps: UploadProps = {
        accept: IMAGE_ACCEPT,
        multiple: false,
        maxCount: 1, // UI 차원의 제한
        fileList: logoFiles,
        beforeUpload: (file) => {
            const error = validateLogo(file as RcFile, logoFiles);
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

    const attaUploadProps: UploadProps = {
        accept: ATTA_ACCEPT,
        multiple: true,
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

    return (
        <form className={`mt-5 flex flex-wrap border-t border-[#052561] text-[15px] ${isSubmitting ? 'pointer-events-none opacity-50' : ''}`} id={'release-form'} onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
            {/* 노출 여부 */}
            <FormField label={VISIBLE.title} isRequired>
                <Controller
                    name="visible"
                    control={control}
                    rules={{ required: '필수 값 입니다.' }}
                    render={({ field }) => <RadioBox datas={VISIBLE.data as unknown as string[]} name="visible" checkedValue={field.value} onChange={(e) => field.onChange(e.target.value)} />}
                />
                {errors.visible?.message && <span className="p-[10px] text-sm text-red-500">{errors.visible.message}</span>}
            </FormField>

            {/* 기구명 (검색 드롭다운) */}
            <FormField label="기구명" isFullWidth={false} isRequired>
                <Controller
                    name="org"
                    control={control}
                    rules={{ required: '필수 값 입니다.' }}
                    render={({ field: { value, onChange } }) => (
                        <Select
                            placeholder="기구명"
                            value={value || undefined}
                            onChange={onChange}
                            className={'h-10 w-2/3'}
                            showSearch
                            allowClear
                            optionFilterProp="label"
                            options={filterData?.orgTypes.map((item) => ({ value: item.codeName, label: item.codeName }))}
                        />
                    )}
                />
                {errors.org?.message && <span className="p-[10px] text-sm text-red-500">{errors.org.message}</span>}
            </FormField>

            {/* 정식명칭 */}
            <FormField label="정식명칭" isFullWidth={false}>
                <Controller name="forumName" control={control} render={({ field }) => <Input {...field} name="forumName" />} />
            </FormField>

            {/* 기술분야 */}
            <FormField label="기술분야" isFullWidth={false} isRequired>
                <div className="mr-[10px] size-3 self-center rounded-full bg-[#0B50D0]" />
                <Controller
                    name="tech"
                    control={control}
                    rules={{ required: '필수 값 입니다.' }}
                    render={({ field: { value, onChange } }) => <Dropdown label={labelText('선택', value)} items={TECH_DROPDOWN_ITEMS.slice(1)} currentValue={value} onChangeValue={onChange} />}
                />
                {errors.tech?.message && <span className="p-[10px] text-sm text-red-500">{errors.tech.message}</span>}
            </FormField>

            {/* 국내/외 구분 */}
            <FormField label="국내/외 구분" isFullWidth={false} isRequired>
                <Controller
                    name="scope"
                    control={control}
                    rules={{ required: '필수 값 입니다.' }}
                    render={({ field: { value, onChange } }) => <Dropdown label={labelText('선택', value)} items={SCOPE_DROPDOWN_ITEMS.slice(1)} currentValue={value} onChangeValue={onChange} />}
                />
                {errors.scope?.message && <span className="p-[10px] text-sm text-red-500">{errors.scope.message}</span>}
            </FormField>

            {/* 설립 목적 */}
            <FormField label="설립 목적" isRequired>
                <Controller name="purpose" control={control} rules={{ required: '필수 값 입니다.' }} render={({ field }) => <Input {...field} name="purpose" />} />
                {errors.scope?.message && <span className="p-[10px] text-sm text-red-500">{errors.scope.message}</span>}
            </FormField>

            {/* 설립일 */}
            <FormField label="설립일" isRequired>
                <Controller
                    name="foundationDate"
                    control={control}
                    rules={{ required: '필수 값 입니다.' }}
                    render={({ field: { value, onChange } }) => (
                        <FormInputCalendar
                            name="foundationDate"
                            width="w-[560px]"
                            // FormInputCalendar는 값 제어 prop이 없어 최초 로드만 defaultValue 사용
                            defaultValue={value && dayjs(value).isValid() ? dayjs(value).format('YYYY.MM.DD') : undefined}
                            onChange={(date: Date) => onChange(date)}
                        />
                    )}
                />
                {errors.foundationDate?.message && <span className="p-[10px] text-sm text-red-500">{errors.foundationDate.message}</span>}
            </FormField>

            {/* 조직도 */}
            <FormField label="조직도">
                <div className={'w-full'}>
                    <Controller
                        name="organizationChart"
                        control={control}
                        render={({ field }) => (
                            <DEXT5Editor
                                id={editorOrganizationRef.current}
                                config={config}
                                readOnly={false}
                                onLoaded={() => {
                                    // setEditorLoaded((prev) => ({ ...prev, content: true }));
                                }}
                            />
                        )}
                    />
                </div>
            </FormField>

            {/* 대표역할 */}
            <FormField label="대표역할" isRequired>
                <Controller name="representativeRole" control={control} rules={{ required: '필수 값 입니다.' }} render={({ field }) => <Input {...field} name="representativeRole" />} />
                {errors.representativeRole?.message && <span className="p-[10px] text-sm text-red-500">{errors.representativeRole.message}</span>}
            </FormField>

            {/* 주요역할 */}
            <FormField label="주요역할" isRequired>
                <Controller name="mainRole" control={control} rules={{ required: '필수 값 입니다.' }} render={({ field }) => <TextArea {...field} name="mainRole" />} />
                {errors.mainRole?.message && <span className="p-[10px] text-sm text-red-500">{errors.mainRole.message}</span>}
            </FormField>

            {/* 표준화절차 및 작업결과물 */}
            <FormField label="표준화절차 및 작업결과물">
                <div className={'w-full'}>
                    <Controller
                        name="standardizationProcedure"
                        control={control}
                        render={({ field }) => (
                            <DEXT5Editor
                                id={editorStandardizationProcedureRef.current}
                                config={config}
                                readOnly={false}
                                onLoaded={() => {
                                    // setEditorLoaded((prev) => ({ ...prev, content: true }));
                                }}
                            />
                        )}
                    />
                </div>
            </FormField>

            {/* 주요표준 */}
            <FormField label="주요표준">
                <Controller name="mainStandard" control={control} render={({ field }) => <TextArea {...field} name="mainStandard" />} />
            </FormField>

            {/* 회의개체 */}
            <FormField label="회의개체">
                <Controller name="meetingEntity" control={control} render={({ field }) => <TextArea {...field} name="meetingEntity" />} />
            </FormField>

            {/* 참가자격 및 회비 */}
            <FormField label="참가자격 및 회비">
                <Controller name="participationQualification" control={control} render={({ field }) => <TextArea {...field} name="participationQualification" />} />
            </FormField>

            {/* 주요 회원사 */}
            <FormField label="주요 회원사" isRequired>
                <Controller name="mainMember" control={control} rules={{ required: '필수 값 입니다.' }} render={({ field }) => <TextArea {...field} name="mainMember" />} />
                {errors.mainMember?.message && <span className="p-[10px] text-sm text-red-500">{errors.mainMember.message}</span>}
            </FormField>

            {/* Mou 현황 */}
            <FormField label="Mou 현황">
                <Controller name="mouStatus" control={control} render={({ field }) => <TextArea {...field} name="mouStatus" />} />
            </FormField>

            {/* 전년대비 특이사항 */}
            <FormField label="전년대비 특이사항">
                <Controller name="specialFeatures" control={control} render={({ field }) => <TextArea {...field} name="specialFeatures" />} />
            </FormField>

            {/* 사무국 */}
            <FormField label="사무국">
                <div className="flex w-full flex-col gap-[10px]">
                    <SubField title="홈페이지" hasBorder>
                        <Controller name="officeHomepage" control={control} render={({ field }) => <Input {...field} name="officeHomepage" />} />
                    </SubField>
                    <SubField title="담당자" hasBorder>
                        <Controller name="officeManager" control={control} render={({ field }) => <Input {...field} name="officeManager" />} />
                    </SubField>
                    <SubField title="사무국" hasBorder>
                        <Controller name="office" control={control} render={({ field }) => <Input {...field} name="office" />} />
                    </SubField>
                    <SubField title="사무국 주소" hasBorder>
                        <Controller name="officeAddress" control={control} render={({ field }) => <Input {...field} name="officeAddress" />} />
                    </SubField>
                    <SubField title="전화" hasBorder>
                        <Controller name="officePhone" control={control} render={({ field }) => <Input {...field} name="officePhone" />} />
                    </SubField>
                    <SubField title="E-mail" hasBorder>
                        <Controller name="officeEmail" control={control} render={({ field }) => <Input {...field} name="officeEmail" />} />
                    </SubField>
                </div>
            </FormField>

            {/* 파일 업로드 (비제어: name 기반으로 FormData 수집) */}
            <FormField label="로고 이미지">
                <Upload {...logoUploadProps}>
                    <Button width="w-[139px]" variant="allBlue" fontWeight="bold" className={'cursor-pointer'}>
                        파일 선택
                    </Button>
                </Upload>
            </FormField>

            <FormField label="첨부파일">
                <Upload {...attaUploadProps}>
                    <Button width="w-[139px]" variant="allBlue" fontWeight="bold" className={'cursor-pointer'}>
                        파일 선택
                    </Button>
                </Upload>
            </FormField>

            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      //@ts-ignore
                      onDelete: handleDelete, // 여기서 props 주입
                  })
                : children}
        </form>
    );
};

export default FormSection;
