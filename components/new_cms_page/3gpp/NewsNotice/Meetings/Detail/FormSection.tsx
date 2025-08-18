'use client';

import { useEffect } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import Textarea from '@/components/ui/new-cms/Textarea';
import CheckBox from '@/components/new_cms/common/CheckBox';
import { usePathname, useRouter } from 'next/navigation';
import { message, Select } from 'antd';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { Controller, useForm } from 'react-hook-form';
import dayjs from 'dayjs';
import RadioBox from '@/components/new_cms/common/RadioBox';

interface Props {
    children: React.ReactNode;
    state?: string;
    defaultClassification?: string | null;
}

const MEETING_STATE = {
    title: '일정 상태',
    data: ['예정', '진행', '종료', '취소'],
};

const CLASSIFICATION = {
    title: '미팅구분',
    data: ['Face To Face', 'Online'],
};

const DATE_HOUR_OPTIONS = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
const DATE_MINUTE_OPTIONS = ['00', '30'];

// NHS
type FormData = {
    stdScheduleId: number | null;
    state: string;
    workingGroup: string;
    isHost: boolean;
    title: string;
    classification: string;

    startDate: string;
    startDateHour: string;
    startDateMinute: string;

    endDate: string;
    endDateHour: string;
    endDateMinute: string;

    place: string;
    url: string;
    content: string;

    registerDate: string;
    updatedDate: string;
};

const FormSection = ({ children, state, defaultClassification }: Props) => {
    // 조회
    const usePath = usePathname();
    const stdScheduleId = usePath?.split('/').slice(-1)[0];

    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const queryClient = useQueryClient();

    // React Hook Form Section
    const {
        control,
        reset,
        watch,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            stdScheduleId: stdScheduleId === 'create' ? null : Number(stdScheduleId),
            state: '',
            workingGroup: '',
            isHost: false,
            title: '',
            classification: '',

            startDate: new Date().toISOString().split('T')[0],
            startDateHour: '',
            startDateMinute: '',

            endDate: new Date().toISOString().split('T')[0],
            endDateHour: '',
            endDateMinute: '',

            place: '',
            url: '',
            content: '',

            registerDate: '',
            updatedDate: '',
        },
    });
    // Data Fetch
    // 1. WG Dropdown
    const { data: wgApiResponse, isLoading: isWgLoading } = useQuery({
        queryKey: ['workingGroupApiResponse'],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/std-schedules/filters`;
            const response = await axios.get(apiUrl);

            return response.data.data.techGroupList;
        },
    });

    const wgDropdown = wgApiResponse?.map((wg) => ({
        value: wg.groupSeq,
        label: wg.relatedOrg,
    }));
    // 2. Detail
    const dataFetchEnable = !!stdScheduleId && !isNaN(Number(stdScheduleId));
    const { data: scheduleApiResponse, isLoading: isScheduleLoading } = useQuery({
        queryKey: ['schedules', 'detail', stdScheduleId],
        queryFn: async () => {
            try {
                const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/std-schedules/${stdScheduleId}`;
                const response = await axios.get(apiUrl);
                console.log('response:', response.data.data);

                return response.data.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        enabled: dataFetchEnable,
    });

    //data trim
    //Data Mapping
    useEffect(() => {
        if (!dataFetchEnable || isScheduleLoading) return;

        reset({
            state: scheduleApiResponse?.state,
            workingGroup: scheduleApiResponse.relatedOrg,
            isHost: scheduleApiResponse.isHostedByTta === 'Y',
            title: scheduleApiResponse.title,
            classification: scheduleApiResponse.type,

            startDate: dayjs(scheduleApiResponse.startDate).format('YYYY-MM-DD'),
            startDateHour: dayjs(scheduleApiResponse.startDate).format('HH'),
            startDateMinute: dayjs(scheduleApiResponse.startDate).format('mm'),

            endDate: dayjs(scheduleApiResponse.endDate).format('YYYY-MM-DD'),
            endDateHour: dayjs(scheduleApiResponse.endDate).format('HH'),
            endDateMinute: dayjs(scheduleApiResponse.endDate).format('mm'),

            place: scheduleApiResponse.location,
            url: scheduleApiResponse.url,
            content: scheduleApiResponse.summary,

            registerDate: dayjs(scheduleApiResponse.createdDate).format('YYYY-MM-DD HH:mm:ss'),
            updatedDate: dayjs(scheduleApiResponse.updatedDate).format('YYYY-MM-DD HH:mm:ss'),
        });
    }, [isScheduleLoading, scheduleApiResponse, reset, dataFetchEnable]);

    // OG Code
    const isUpdate = state === 'update';

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const onSubmit = async (data: any) => {
        console.log('data : ', data);
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)} id={'schedule-form'}>
            {contextHolder}
            {/*// TODO : schedule-form 을 BottomSection의 버튼과 매핑 필요!*/}
            <FormField label="상태" isRequired>
                <Controller
                    render={({ field }) => (
                        <Select
                            {...field}
                            className={'h-[44px] w-[200px]'}
                            placeholder={'선택'}
                            options={MEETING_STATE.data.map((item) => ({
                                label: item,
                                value: item,
                                disabled: '취소' !== item,
                            }))}
                            onChange={(value) => {
                                field.onChange(value);
                            }}
                        />
                    )}
                    name={'state'}
                    control={control}
                />
            </FormField>

            <FormField label="워킹그룹" isRequired>
                <Controller
                    render={({ field }) => (
                        <Select
                            {...field}
                            className={'h-[44px] w-[200px]'}
                            placeholder={'선택'}
                            options={wgDropdown}
                            onChange={(value) => {
                                field.onChange(value);
                            }}
                        />
                    )}
                    name={'workingGroup'}
                    control={control}
                />
                <Controller
                    render={({ field }) => (
                        <CheckBox
                            id="isHost"
                            isSelected={field.value}
                            content="TTA 주최"
                            onChange={() => {
                                field.onChange(!field.value);
                            }}
                            className="ml-6"
                        />
                    )}
                    name={'isHost'}
                    control={control}
                />
            </FormField>

            <FormField label="일정명" isRequired>
                <Controller render={({ field }) => <Input name="title" value={field.value} placeholder="일정명을 입력해주세요." className="w-[520px]" />} name={'title'} control={control} />
            </FormField>

            <FormField label={CLASSIFICATION.title} isRequired>
                <Controller
                    render={({ field }) => <RadioBox datas={CLASSIFICATION.data} name="classification" onChange={(e) => field.onChange(e.target.value)} checkedValue={field.value} />}
                    name={'classification'}
                    control={control}
                />
            </FormField>

            <FormField label="회의기간" isRequired>
                <div className="flex w-full flex-col gap-3">
                    <FormSubField title="시작일시" hasBorder>
                        <Controller
                            render={({ field }) => (
                                <InputCalendar
                                    name="startDate"
                                    defaultValue={field.value}
                                    width="w-[340px]"
                                    onChange={(value) => {
                                        console.log('value: ', value);
                                        field.onChange(value);
                                    }}
                                />
                            )}
                            name={'startDate'}
                            control={control}
                        />
                        <Controller
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    className={'h-[44px] w-[200px]'}
                                    placeholder={'선택'}
                                    options={DATE_HOUR_OPTIONS.map((item) => ({
                                        value: String(item),
                                        label: String(item),
                                    }))}
                                    onChange={(value) => {
                                        field.onChange(value);
                                    }}
                                />
                            )}
                            name={'startDateHour'}
                            control={control}
                        />
                        시
                        <Controller
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    className={'h-[44px] w-[200px]'}
                                    placeholder={'선택'}
                                    options={DATE_MINUTE_OPTIONS.map((item) => ({
                                        value: String(item),
                                        label: String(item),
                                    }))}
                                    onChange={(value) => {
                                        field.onChange(value);
                                    }}
                                />
                            )}
                            name={'startDateMinute'}
                            control={control}
                        />
                        분
                    </FormSubField>
                    <FormSubField title="종료일시">
                        <Controller
                            render={({ field }) => (
                                <InputCalendar
                                    name="endDate"
                                    defaultValue={field.value}
                                    width="w-[340px]"
                                    onChange={(value) => {
                                        console.log('value: ', value);
                                        field.onChange(value);
                                    }}
                                />
                            )}
                            name={'endDate'}
                            control={control}
                        />
                        <Controller
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    className={'h-[44px] w-[200px]'}
                                    placeholder={'선택'}
                                    options={DATE_HOUR_OPTIONS.map((item) => ({
                                        value: String(item),
                                        label: String(item),
                                    }))}
                                    onChange={(value) => {
                                        field.onChange(value);
                                    }}
                                />
                            )}
                            name={'endDateHour'}
                            control={control}
                        />
                        시
                        <Controller
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    className={'h-[44px] w-[200px]'}
                                    placeholder={'선택'}
                                    options={DATE_MINUTE_OPTIONS.map((item) => ({
                                        value: String(item),
                                        label: String(item),
                                    }))}
                                    onChange={(value) => {
                                        field.onChange(value);
                                    }}
                                />
                            )}
                            name={'endDateMinute'}
                            control={control}
                        />
                        분
                    </FormSubField>
                </div>
            </FormField>

            <FormField label="회의장소">
                <Controller render={({ field }) => <Input name="place" value={field.value} placeholder="회의장소를 입력해주세요." className="w-[520px]" />} name={'place'} control={control} />
            </FormField>

            <FormField label="3GPP Meeting URL">
                <Controller render={({ field }) => <Input name="url" value={field.value} placeholder="URL을 입력해주세요." className="w-[520px]" />} name={'url'} control={control} />
            </FormField>

            <FormField label="회의 내용/설명">
                <Controller render={({ field }) => <Textarea name="content" value={field.value} placeholder="웹 에디터 영역" className="w-[520px]" />} name={'content'} control={control} />
            </FormField>

            {isUpdate && (
                <>
                    <FormField label="등록일">
                        <Controller render={({ field }) => <Input name="registerDate" value={field.value} placeholder="YYYY-MM-DD HH:MM:SS" disabled />} name={'registerDate'} control={control} />
                    </FormField>

                    <FormField label="수정일">
                        <Controller render={({ field }) => <Input name="updatedDate" value={field.value} placeholder="YYYY-MM-DD HH:MM:SS" disabled />} name={'updatedDate'} control={control} />
                    </FormField>
                </>
            )}
            {children}
        </form>
    );
};

export default FormSection;
