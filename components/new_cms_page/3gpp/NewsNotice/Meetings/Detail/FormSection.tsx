'use client';

import React, { useEffect } from 'react';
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
import LoadingDialog from '@/components/common/form/Loading';

interface Props {
    children: React.ReactNode;
    state?: string;
    defaultClassification?: string | null;
}
enum ERROR_MESSAGE {
    REQUIRED = '필수값입니다.',
}
const MEETING_STATE = {
    title: '일정 상태',
    data: ['예정', '진행중', '종료', '취소'],
};

const CLASSIFICATION = {
    title: '미팅구분',
    data: ['Face to Face', 'Online'],
};

const DATE_HOUR_OPTIONS = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
const DATE_MINUTE_OPTIONS = ['00', '30'];

type FormData = {
    stdScheduleId: number | null;
    state: string;
    workingGroup: number | null;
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
        handleSubmit,
        setError,
        formState: { errors },
        getValues,
        trigger
    } = useForm<FormData>({
        defaultValues: {
            stdScheduleId: stdScheduleId === 'create' ? null : Number(stdScheduleId),
            state: '',
            workingGroup: null,
            isHost: false,
            title: '',
            classification: '',

            startDate: new Date().toISOString().split('T')[0],
            startDateHour: '00',
            startDateMinute: '00',

            endDate: new Date().toISOString().split('T')[0],
            endDateHour: '00',
            endDateMinute: '00',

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

                return response.data.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        enabled: dataFetchEnable,
    });

    //Data Mapping
    useEffect(() => {
        if (!dataFetchEnable || isScheduleLoading) return;

        reset({
            state: scheduleApiResponse?.state,
            workingGroup: scheduleApiResponse.groupSeq,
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

    const isUpdate = state === 'update';

    const handleDelete = async () => {
        if (!stdScheduleId) return;

        try {
            messageApi.open({
                type: 'loading',
                content: '삭제중입니다.',
                key: 'msg',
                duration: 0,
            });
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/std-schedules/delete`;
            await axios.post(apiUrl, {
                stdScheduleIdList: [stdScheduleId],
            });

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['schedules']);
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

    const validateDateRange = (startDate: Date, endDate: Date) => {
        const isValid = dayjs(startDate).isBefore(dayjs(endDate));
        if (!isValid) {
            setError('startDate', {
                type: 'manual',
                message: '시작일시는 종료일시보다 빠르거나 같아야 합니다.',
            });
        }

        return isValid;
    };

    const onSubmit = async (data: any) => {
        const reqDTO = {
            stdScheduleId: isUpdate ? Number(stdScheduleId) : null,
            isCanceled: data.state === '취소' ? 'Y' : 'N',
            isHostedByTta: data.isHost ? 'Y' : 'N',
            groupSeq: data.workingGroup,
            title: data.title,
            type: data.classification,
            startDate: dayjs(`${data.startDate} ${data.startDateHour}:${data.startDateMinute}`), // TODO :  타임존 문제 해결필요, 현재 19시로 입력이 들어오면 백엔드에서 처리를 10시로 처리함 : 9시간 차이 -> UTC 차이
            endDate: dayjs(`${data.endDate} ${data.endDateHour}:${data.endDateMinute}`),
            location: data.place,
            url: data.url,
            summary: data.content,
        };
        if (!validateDateRange(reqDTO.startDate.toDate(), reqDTO.endDate.toDate())) {
            messageApi.open({
                type: 'error',
                content: '에러. 날짜를 확인해주세요.',
                key: 'msg',
            });
            return;
        }
        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/std-schedules/meeting/${isUpdate ? 'update' : 'create'}`;
        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                key: 'msg',
                duration: 0,
            });

            await axios.post(apiUrl, reqDTO);

            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['schedules']);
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
            throw error;
        }
    };

    const handelCancel = async () => {
        if (!stdScheduleId) return;

        try {
            messageApi.open({
                type: 'loading',
                content: '취소중입니다.',
                key: 'msg',
                duration: 0,
            });
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/std-schedules/cancel`;
            await axios.post(apiUrl, {
                stdScheduleId: stdScheduleId,
            });

            messageApi.open({
                type: 'success',
                content: '취소가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['schedules']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '취소 중 오류가 발생했습니다.',
                key: 'msg',
            });
        }
    };

    if (isScheduleLoading || isWgLoading) return <LoadingDialog isLoading={true} />;

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)} id={'schedule-form'}>
            {contextHolder}
            <FormField label="상태">
                <Controller
                    render={({ field }) => (
                        <Input
                            name={'state'}
                            value={field.value}
                            placeholder="임의 입력 불가"
                            className="w-[520px]"
                            onChange={(e) => {
                                field.onChange(e.target.value);
                            }}
                            disabled={true}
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
                    rules={{ required: ERROR_MESSAGE.REQUIRED }}
                />
                {errors.workingGroup?.message && <span className="p-[10px] text-sm text-red-500">{errors.workingGroup.message}</span>}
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
                <Controller
                    render={({ field }) => (
                        <Input
                            name="title"
                            value={field.value}
                            placeholder="일정명을 입력해주세요."
                            className="w-[520px]"
                            onChange={(e) => {
                                field.onChange(e.target.value);
                            }}
                        />
                    )}
                    name={'title'}
                    control={control}
                    rules={{ required: ERROR_MESSAGE.REQUIRED }}
                />
                {errors.title?.message && <span className="p-[10px] text-sm text-red-500">{errors.title.message}</span>}
            </FormField>

            <FormField label={CLASSIFICATION.title} isRequired>
                <Controller
                    render={({ field }) => (
                        <RadioBox
                            datas={CLASSIFICATION.data}
                            name="classification"
                            onChange={(e) => {
                                field.onChange(e.target.value);
                            }}
                            checkedValue={field.value}
                        />
                    )}
                    name={'classification'}
                    control={control}
                    rules={{ required: ERROR_MESSAGE.REQUIRED }}
                />
                {errors.classification?.message && <span className="p-[10px] text-sm text-red-500">{errors.classification.message}</span>}
            </FormField>

            <FormField label="회의기간" isRequired>
                <div className="flex w-full flex-col gap-3">
                    <FormSubField title="시작일시" hasBorder>
                        <Controller
                            render={({ field }) => (
                                <InputCalendar
                                    name="startDate"
                                    defaultValue={field.value}
                                    width={'w-[340px]'}
                                    onChange={(value) => {
                                        field.onChange(dayjs(value).format('YYYY-MM-DD'));
                                    }}
                                />
                            )}
                            name={'startDate'}
                            control={control}
                            rules={{ required: ERROR_MESSAGE.REQUIRED }}
                        />
                        <Controller
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    className={`h-[44px] w-[200px] ${errors.startDateHour?.message ? 'rounded-md border-[1px] border-red-500' : ''}`}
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
                            rules={{ required: ERROR_MESSAGE.REQUIRED }}
                        />
                        시
                        <Controller
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    className={`h-[44px] w-[200px] ${errors.startDateMinute?.message ? 'rounded-md border-[1px] border-red-500' : ''}`}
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
                            rules={{ required: ERROR_MESSAGE.REQUIRED }}
                        />
                        분{errors.startDate?.message && <span className="p-[10px] text-sm text-red-500">{errors.startDate.message}</span>}
                    </FormSubField>
                    <FormSubField title="종료일시">
                        <Controller
                            render={({ field }) => (
                                <InputCalendar
                                    name="endDate"
                                    defaultValue={field.value}
                                    width="w-[340px]"
                                    onChange={(value) => {
                                        field.onChange(dayjs(value).format('YYYY-MM-DD'));
                                    }}
                                />
                            )}
                            name={'endDate'}
                            control={control}
                            rules={{ required: ERROR_MESSAGE.REQUIRED }}
                        />
                        <Controller
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    className={`h-[44px] w-[200px] ${errors.endDateHour?.message ? 'rounded-md border-[1px] border-red-500' : ''}`}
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
                            rules={{ required: ERROR_MESSAGE.REQUIRED }}
                        />
                        시
                        <Controller
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    className={`h-[44px] w-[200px] ${errors.endDateMinute?.message ? 'rounded-md border-[1px] border-red-500' : ''}`}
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
                            rules={{ required: ERROR_MESSAGE.REQUIRED }}
                        />
                        분{errors.endDate?.message && <span className="p-[10px] text-sm text-red-500">{errors.endDate.message}</span>}
                    </FormSubField>
                </div>
            </FormField>

            <FormField label="회의장소">
                <Controller
                    render={({ field }) => (
                        <Input
                            name="place"
                            value={field.value}
                            placeholder="회의장소를 입력해주세요."
                            className="w-[520px]"
                            onChange={(e) => {
                                field.onChange(e.target.value);
                            }}
                        />
                    )}
                    name={'place'}
                    control={control}
                />
            </FormField>

            <FormField label="3GPP Meeting URL">
                <Controller
                    render={({ field }) => (
                        <Input
                            name="url"
                            value={field.value}
                            placeholder="URL을 입력해주세요."
                            className="w-[520px]"
                            onChange={(e) => {
                                field.onChange(e.target.value);
                            }}
                        />
                    )}
                    name={'url'}
                    control={control}
                />
            </FormField>

            <FormField label="회의 내용/설명">
                <Controller
                    render={({ field }) => (
                        <Textarea
                            name="content"
                            value={field.value}
                            placeholder="회의 내용/설명을 입력해주세요."
                            className="w-[520px]"
                            onChange={(e) => {
                                field.onChange(e.target.value);
                            }}
                        />
                    )}
                    name={'content'}
                    control={control}
                />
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
            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      //@ts-ignore
                      onDelete: handleDelete,
                      onCancel: handelCancel,
                      state: state,
                  })
                : children}
        </form>
    );
};

export default FormSection;
