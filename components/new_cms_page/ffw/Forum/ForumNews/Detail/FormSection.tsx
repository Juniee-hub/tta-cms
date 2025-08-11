'use client';

import LoadingDialog from '@/components/common/form/Loading';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import { CheckboxType } from '@/components/new_cms_page/ffw/Forum/ForumNews';
import axios from '@/lib/axios';
import { TECH_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';
import { uniqId } from '@/lib/functions';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import dayjs from 'dayjs';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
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

    const onSubmit = async (data: FormValues) => {
        console.log('data:', data);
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
        // console.log('FormData entries:', Object.fromEntries(formData));

        const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/newss/${dataFetchEnable ? 'update-news' : 'create-news'}`;

        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                duration: 0,
                key: 'msg',
            });
            //MEMO: 첨부파일 없으면 json 으로.
            await axios.post(apiUrl, submitData);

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
                <EventFormSection control={control} rawData={rawData} editorIdRef={editorIdRefConference} editorSummaryRef={editorSummaryRefConference} filterData={filterData} />
            ) : (
                <NewsFormSection control={control} rawData={rawData} editorIdRef={editorIdRefNews} editorSummaryRef={editorSummaryRefNews} filterData={filterData} />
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
