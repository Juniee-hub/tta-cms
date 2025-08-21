'use client';

import LoadingDialog from '@/components/common/form/Loading';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import { CheckboxType } from '@/components/new_cms_page/ffw/Forum/ForumNews';
import axios from '@/lib/axios';
import { TECH_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';
import { uniqId } from '@/lib/functions';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Modal, Upload, UploadFile, UploadProps } from 'antd';
import { RcFile } from 'antd/es/upload';
import dayjs from 'dayjs';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { EventFormSection } from './EventFormSection';
import { NewsFormSection } from './NewsFormSection';

interface Props {
    children: React.ReactNode;
    defaultCategory: string;
    defaultLocation: string;
}

const LOCATION = {
    title: '국내/외',
    data: ['국내', '해외'],
};

const CATEGORY = {
    title: '카테고리',
    data: ['행사', '뉴스'],
};

type FormValues = {
    // 공통 필드
    countryType: string;
    country: string;
    category: string;
    state: string;
    publishDate: string;
    registerDate: string;
    org: string;
    tech: string;
    title: string;
    titleTranslation: string;
    author: string;
    content: string;
    files: FileList | null;
    url: string;

    // 뉴스 전용
    koreanSummary?: string;

    // 행사 전용
    summary?: string;
    eventPeriod?: string;
    place?: string;
    host?: string;
};
type FilterData =
    | {
          [key: string]: [
              {
                  codeId: number;
                  codeName: string;
              }
          ];
      }
    | undefined;

// 서버 파일 메타 확장
type ServerFile = UploadFile & {
    isServer?: boolean; // 서버에 이미 존재하는 파일 여부
    serverId?: number; // 서버 파일 PK
};

const MAX_FILE_MB = 10; // 파일 1개 최대 10MB
const MAX_TOTAL_MB = 50; // 전체 합계 50MB
const ACCEPT_EXTS = ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx', '.png', '.jpg', '.jpeg', '.gif'];
const ACCEPT_ATTR = ACCEPT_EXTS.join(',');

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

export const FormSection = ({ children, defaultCategory, defaultLocation }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const usePath = usePathname();
    const forumId = usePath?.split('/').slice(-1)[0];
    const queryClient = useQueryClient();
    const [renderer, setRenderer] = useState(false);

    const editorSummaryRefNews = useRef(`dext5-editor_summary_news${uniqId()}`);
    const editorIdRefNews = useRef(`dext5-editor_news${uniqId()}`);

    const editorSummaryRefConference = useRef(`dext5-editor_summary_conference${uniqId()}`);
    const editorIdRefConference = useRef(`dext5-editor_conference${uniqId()}`);

    const {
        handleSubmit,
        control,
        register,
        setValue,
        getValues,
        formState: { errors },
        setError,
        reset,
        watch,
        clearErrors,
    } = useForm<FormValues>({
        defaultValues: {
            country: defaultLocation,
            category: defaultCategory,
            state: '',
            publishDate: '',
            registerDate: '',
            org: '',
            tech: '',
            title: '',
            titleTranslation: '',
            author: '',
            url: '',
        },
    });

    const dataFetchEnable = !!forumId && !isNaN(Number(forumId));
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['forum-news', 'detail', forumId],
        queryFn: async () => {
            const response = await axios(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/newss/${forumId}`);
            return await response.data.data;
        },
        enabled: dataFetchEnable,
    });

    const { data: filterData, isLoading: filterIsLoading } = useQuery({
        queryKey: ['forum-news', 'filter'],
        queryFn: async () => {
            const response = await axios(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/newss/form-filters`);
            return await response.data.data;
        },
        staleTime: 1000 * 60 * 60 * 24, // 24시간
        gcTime: 1000 * 60 * 60 * 24 * 7, // 7일
    });

    // 데이터 초기하
    useEffect(() => {
        if (!rawData || !filterData) return;
        // 🟡 rawData의 data만 추출
        const data = rawData;

        const org = filterData?.orgTypes.find((item) => item.codeId.toString() === data.forumName);

        setValue('countryType', data.natType === '국외' ? '해외' : '국내');
        setValue('category', data.category || '');
        setValue('state', data.status || '');
        setValue('publishDate', data.pubDate || '');
        setValue('registerDate', data.regDate || '');
        setValue('org', org?.codeName || '');
        setValue('tech', data.forumAreaNo ? TECH_DROPDOWN_ITEMS[data.forumAreaNo] : '');

        setValue('title', data.forumTitle || '');
        setValue('titleTranslation', data.forumRegTitle || '');
        setValue('author', data.pubName || ''); // 데이터에 없음, 필요시 백엔드 반영
        setValue('summary', data.forumRegSummary || data.forumSummary || '');
        setValue('eventPeriod', data.forumConfDate || '');
        setValue('place', data.forumConfPlace || '');
        // setValue('country', data.forumConfCountry || '');
        setValue('host', data.host || '');
        setValue('content', data.forumRegContents || data.forumContents || '');
        setValue('url', data.forumSourceLink || '');

        // 온라인/버추얼 여부 → 'Online' | 'Virtual' 선택값으로 변환
        if (data.forumConfOnline === 'Y') {
            setValue('country', 'Online');
        } else if (data.forumConfVirtual === 'Y') {
            setValue('country', 'Virtual');
        }
    }, [rawData, setValue, filterData]);

    const [category, setCategory] = useState(defaultCategory); // 렌더링을 트리거할 상태
    useEffect(() => {
        const alternate = defaultCategory === '뉴스' ? '행사' : '뉴스';

        setValue('category', alternate); // hook form 내부 변경
        setCategory(alternate); // React 상태 변경으로 렌더링 유도

        const timeout = setTimeout(() => {
            setValue('category', defaultCategory);
            setCategory(defaultCategory);
            setRenderer(true);
        }, 700); // 살짝 딜레이 후 다시 원상 복구

        return () => clearTimeout(timeout);
    }, [defaultCategory, setValue]);

    //@Memo : 첨부파일 관련
    // ✅ 파일 상태 (서버+로컬 혼합)
    const [files, setFiles] = useState<ServerFile[]>([]);
    const [preview, setPreview] = useState<{ open: boolean; url?: string; name?: string }>({
        open: false,
    });

    // ✅ 예시: 초기 로드 시 서버 첨부 불러오기 (rawData 등에서 받아왔다고 가정)
    useEffect(() => {
        // 예시 데이터. 실제로는 API 호출 or props(rawData.attachments)
        const initialFromServer = [
            { id: 101, name: 'spec.pdf', url: '/files/101', size: 1024 * 500, contentType: 'application/pdf' },
            { id: 102, name: 'diagram.png', url: '/files/102', size: 1024 * 1000, contentType: 'image/png' },
        ];

        const mapped: ServerFile[] = initialFromServer.map((f) => ({
            uid: `server-${f.id}`,
            name: f.name,
            status: 'done',
            url: f.url,
            size: f.size,
            type: f.contentType as any,
            isServer: true,
            serverId: f.id,
        }));

        setFiles(mapped);
    }, []);

    // ✅ 현재 총 용량
    const totalMB = useMemo(() => mb(files.reduce((sum, f) => sum + (f.size ?? 0), 0)), [files]);

    // ✅ 파일 검증
    const validateFile = (file: RcFile, currentList: UploadFile[]): string | null => {
        const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
        if (!ACCEPT_EXTS.includes(ext)) return `허용되지 않는 형식: ${file.name}`;
        if (mb(file.size) > MAX_FILE_MB) return `파일 용량 초과(${MAX_FILE_MB}MB): ${file.name}`;
        if (currentList.some((f) => f.name === file.name)) return `이미 추가된 파일: ${file.name}`;

        const nextTotal = currentList.reduce((s, f) => s + (f.size ?? 0), 0) + file.size;
        if (mb(nextTotal) > MAX_TOTAL_MB) return `총 용량 ${MAX_TOTAL_MB}MB 초과`;

        return null; // 통과
    };

    // ✅ antd Upload 핸들러 (자식으로 내려줄 것)
    const uploadProps: UploadProps = {
        accept: ACCEPT_ATTR,
        multiple: true,
        fileList: files,
        beforeUpload: (file) => {
            const error = validateFile(file as RcFile, files);
            if (error) {
                messageApi.error(error); // ✅ 문자열만 전달
                return Upload.LIST_IGNORE; // 목록 추가 자체를 막음
            }
            return false; // 자동 업로드 방지(목록엔 추가)
        },
        onChange: ({ fileList }) => setFiles(fileList),
        // onRemove: async (file) => {
        //     // 서버 파일이면 삭제 API 호출 (서버 메타는 any로 접근)
        //     const f = file as any;
        //     if (f.isServer && f.serverId) {
        //         try {
        //             await axios.delete(`/api/v1/attachments/${f.serverId}`);
        //             messageApi.success('서버 첨부 삭제 완료');
        //         } catch {
        //             messageApi.error('서버 첨부 삭제 실패');
        //             return false; // 제거 중단
        //         }
        //     }
        //     return true; // 제거 허용
        // },
        onPreview: async (file) => {
            const isImage = /\.(png|jpe?g|gif)$/i.test(file.name);
            if (file.url) {
                if (isImage) {
                    Modal.info({
                        title: file.name,
                        content: <img alt={file.name} src={file.url} style={{ width: '100%' }} />,
                        icon: null,
                        width: 800,
                    });
                } else {
                    window.open(file.url, '_blank', 'noopener,noreferrer');
                }
            } else if (file.originFileObj && isImage) {
                const blobUrl = URL.createObjectURL(file.originFileObj);
                Modal.info({
                    title: file.name,
                    content: <img alt={file.name} src={blobUrl} style={{ width: '100%' }} />,
                    icon: null,
                    width: 800,
                    onOk: () => URL.revokeObjectURL(blobUrl),
                });
            }
        },
        showUploadList: { showPreviewIcon: true, showRemoveIcon: true, showDownloadIcon: false },
    };

    const onSubmit = async (data: FormValues) => {
        console.log('data:', { ...data, files });
        // 1. DEXT5Editor의 값 수동으로 가져오기
        const editorConferenceValue = (window as any).DEXT5?.getBodyValue(editorIdRefConference.current);
        const editorSummaryConferenceValue = (window as any).DEXT5?.getBodyValue(editorSummaryRefConference.current);
        const editorNewsValue = (window as any).DEXT5?.getBodyValue(editorIdRefNews.current);
        const editorSummaryNewsValue = (window as any).DEXT5?.getBodyValue(editorSummaryRefNews.current);

        const submitData = {
            // ...data,
            //TODO: 확인필요
            natType: data.countryType,

            category: data.category,
            pubDate: dayjs(data.publishDate).format('YYYY.MM.DD'),
            forumName: data.org,
            forumAreaNo: data.tech,
            forumRegTitle: data.title,
            pubName: data.author,
            forumConfDate: data.eventPeriod,
            forumConfPlace: data.place,
            forumConfCountry: data.country,
            forumConfOnline: data.country === 'Online' ? 'Y' : 'N',
            forumConfVirtual: data.country === 'Virtual' ? 'Y' : 'N',

            host: data.host,
            forumSourceLink: data.url,
            forumRegSummary: watch('category') === '뉴스' ? editorSummaryNewsValue : editorSummaryConferenceValue,
            forumRegContents: watch('category') === '뉴스' ? editorNewsValue : editorConferenceValue,
            ...(forumId && { forumNewsNo: Number(forumId) }),
        };
        console.log('submit data:', submitData);

        const formData = new FormData();
        for (const key in submitData) {
            //@ts-ignore
            formData.append(key, submitData[key as keyof FormValues] ?? '');
        }
        //@ts-ignore
        formData.append('reqDTO', new Blob([JSON.stringify(submitData)], { type: 'application/json' }));
        // console.log('FormData entries:', Object.fromEntries(formData));

        /*
            let dummyLogoBlob = new Blob([], { type: 'image/png' });
            if (logoImage) {
                dummyLogoBlob = new Blob([logoImage], { type: 'image/png' });
            }
            const dummyLogoFile = new File([dummyLogoBlob], 'dummy-logo.png', { type: 'image/png' });
            formData.append('logoImageFile', dummyLogoFile);
        */
        // 2) 파일들 - 서버 파라미터 이름(예: 'files')은 백엔드와 통일
        files.forEach((f) => {
            const fileObj = f.originFileObj as File | undefined;
            if (fileObj) {
                formData.append('attaFile', fileObj, fileObj.name);
            }
        });
        console.log('submitData:', submitData);

        // Log all FormData entries
        //@ts-ignore
        for (const pair of formData.entries()) {
            console.log(`${pair[0]}: ${pair[1]}`);
        }

        const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/newss/${dataFetchEnable ? 'update-news' : 'create-news'}`;

        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                duration: 0,
                key: 'msg',
            });
            //MEMO: 첨부파일 없으면 json 으로.
            if (files.length === 0) {
                await axios.post(apiUrl, submitData);
            } else {
                await axios.post(apiUrl, formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });
            }

            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    setFiles((prev) => prev.filter((f) => f.isServer));
                    // @ts-ignore
                    queryClient.invalidateQueries(['forum-news']);
                    // router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
        }

        return false;
    };

    const handleDelete = async () => {
        const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/newss/delete-news/${forumId}`;
        try {
            await axios.post(apiUrl, {
                forumNewsNo: Number(forumId),
            });
            messageApi.open({
                type: 'success',
                content: '삭제되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['forum-news']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
        }
    };

    const handleCategoryChange = async (type: CheckboxType) => {
        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                duration: 0,
                key: 'msg',
            });

            await axios.post(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/newss/update-new-status`, {
                updateList: [
                    {
                        forumNewsNo: forumId,
                        status: type === 'hide' ? '숨김' : type === 'complete' ? '완료' : '완료',
                    },
                ],
            });

            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['forum-news']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
        }
    };

    if (isLoading)
        return (
            <>
                <LoadingDialog isLoading={true} />
            </>
        );

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" id="forum-form" onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
            {!renderer && <div className="h-dvh w-full bg-white" />}

            {/* 국내/해외 */}
            <FormField label={LOCATION.title} isRequired>
                <Controller
                    name="countryType"
                    control={control}
                    render={({ field }) => <RadioBox datas={LOCATION.data} name="countryType" onChange={(e) => field.onChange(e.target.value)} checkedValue={field.value} />}
                />
            </FormField>

            {/* 카테고리 (행사/뉴스) */}
            <FormField label={CATEGORY.title} isRequired isFullWidth={false}>
                <Controller
                    name="category"
                    control={control}
                    render={({ field }) => (
                        <RadioBox
                            datas={CATEGORY.data}
                            name="category"
                            onChange={(e) => {
                                field.onChange(e.target.value); // RHF
                                setCategory(e.target.value); // React 상태
                            }}
                            checkedValue={field.value}
                        />
                    )}
                />
            </FormField>

            {/* 내부 폼 섹션 */}
            {category === '행사' ? (
                <EventFormSection
                    control={control}
                    rawData={rawData}
                    editorIdRef={editorIdRefConference}
                    editorSummaryRef={editorSummaryRefConference}
                    filterData={filterData}
                    // ✅ 업로드 제어 prop
                    uploadProps={uploadProps}
                />
            ) : (
                <NewsFormSection
                    control={control}
                    rawData={rawData}
                    editorIdRef={editorIdRefNews}
                    editorSummaryRef={editorSummaryRefNews}
                    filterData={filterData}
                    // ✅ 업로드 제어 prop
                    uploadProps={uploadProps}
                />
            )}

            {/* 자식에 이벤트 주입 */}
            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      //@ts-ignore
                      onDelete: handleDelete,
                      onCategoryChange: handleCategoryChange,
                      onClearForm: () => {
                          messageApi.open({
                              type: 'success',
                              content: '성공적으로 적용되었습니다.',
                              key: 'msg',
                              duration: 1,
                              onClose: () => {
                                  reset();

                                  // DEXT5Editor의 값 설정
                                  (window as any).DEXT5.SetBodyValue('', editorSummaryRefConference.current);
                                  (window as any).DEXT5.SetBodyValue('', editorIdRefNews.current);
                                  (window as any).DEXT5.SetBodyValue('', editorIdRefConference.current);
                                  (window as any).DEXT5.SetBodyValue('', editorSummaryRefNews.current);
                              },
                          });
                      },
                  })
                : children}
        </form>
    );
};
