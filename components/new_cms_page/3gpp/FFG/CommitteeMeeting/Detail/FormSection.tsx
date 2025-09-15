import React, { useEffect } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import Textarea from '@/components/ui/new-cms/Textarea';
import { Controller, useForm } from 'react-hook-form';
import dayjs from 'dayjs';
import { message, Select } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '@/lib/axios';

interface Props {
    children: React.ReactNode;
    state: string;
}

const DATE_HOUR_OPTIONS = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
const DATE_MINUTE_OPTIONS = ['00', '10', '20', '30', '40', '50'];

type FormData = {
    title: string;
    sessionSeq: string;
    startDate: string;
    startDateHour: string;
    startDateMinute: string;
    endDate: string;
    endDateHour: string;
    endDateMinute: string;
    location: string;
    summary: string;
};

const FormSection = ({ children, state }: Props) => {
    // 조회
    const usePath = usePathname();
    const stdScheduleId = usePath?.split('/').slice(-1)[0];

    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const queryClient = useQueryClient();

    const {
        handleSubmit,
        control,
        formState: { errors },
        getValues,
        trigger,
        reset,
    } = useForm<FormData>({
        defaultValues: {
            title: '',
            sessionSeq: '',
            startDate: dayjs().format('YYYY-MM-DD'),
            startDateHour: '00',
            startDateMinute: '00',
            endDate: dayjs().format('YYYY-MM-DD'),
            endDateHour: '00',
            endDateMinute: '00',
            location: '',
        },
        mode: 'onChange',
    });

    // Data Fetch
    const dataFetchEnable = !!stdScheduleId && !isNaN(Number(stdScheduleId));
    const { data: apiResponse, isLoading } = useQuery({
        queryKey: ['ffg-schedules', 'detail', stdScheduleId],
        queryFn: async () => {
            try {
                const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/std-schedules/${stdScheduleId}`;
                const response = await axios.get(apiUrl);

                return response.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        enabled: dataFetchEnable,
        select: (data) => data.data,
    });

    useEffect(() => {
        if (!dataFetchEnable || isLoading) return;

        reset({
            title: apiResponse.title,
            sessionSeq: apiResponse.sessionSeq,
            startDate: dayjs(apiResponse.startDate).format('YYYY-MM-DD'),
            startDateHour: dayjs(apiResponse.startDate).format('HH'),
            startDateMinute: dayjs(apiResponse.startDate).format('mm'),
            endDate: dayjs(apiResponse.endDate).format('YYYY-MM-DD'),
            endDateHour: dayjs(apiResponse.endDate).format('HH'),
            endDateMinute: dayjs(apiResponse.endDate).format('mm'),
            location: apiResponse.location,
            summary: apiResponse.summary,
        });
    }, [apiResponse, dataFetchEnable, isLoading, reset]);

    //TODO: 폼 제출 시 드랍다운 상태값 , 체크값을 포함한 등록, 수정 등 api 호출 필요
    const onSubmit = async (data: FormData) => {
        console.log('제출 로직 시작');
        console.log('data : ', data);
    };

    const handleDelete = async () => {
        console.log('삭제 로직 구현 필요');
    };
    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            <FormField label="회차수" isRequired>
                <Controller
                    render={({ field }) => (
                        <Input
                            name={'sessionSeq'}
                            value={field.value}
                            placeholder={'회차수를 입력해주세요.'}
                            className="w-[520px]"
                            onChange={(e) => {
                                field.onChange(e.target.value);
                                console.log('value : ', e.target.value);
                            }}
                        />
                    )}
                    name={'sessionSeq'}
                    control={control}
                    rules={{
                        required: '숫자를 입력해주세요.',
                        validate: (sessionSeq) => {
                            if (isNaN(Number(sessionSeq))) return '숫자를 입력해주세요.';
                            return true;
                        },
                    }}
                />
                {errors.sessionSeq?.message && <span className="p-[10px] text-sm text-red-500">{errors.sessionSeq.message}</span>}
            </FormField>

            <FormField label="회의기간" isRequired>
                <div className="flex w-full flex-col gap-3">
                    <FormSubField title="시작일시" hasBorder>
                        <Controller
                            name={'startDate'}
                            control={control}
                            render={
                                // @ts-ignore
                                ({ field }) => (
                                    <InputCalendar
                                        name="startDate"
                                        width="w-[340px]"
                                        defaultValue={field.value || ''}
                                        onChange={(value) => {
                                            field.onChange(dayjs(value).format('YYYY-MM-DD'));
                                            // startDate 값이 변경되면 양쪽 필드 모두 유효성 검사
                                            trigger('startDate');
                                            trigger('endDate');
                                        }}
                                    />
                                )
                            }
                            rules={{
                                validate: () => {
                                    const dayjsStartDate = dayjs(getValues('startDate'))
                                        .set('hour', parseInt(getValues('startDateHour')))
                                        .set('minute', parseInt(getValues('startDateMinute')));

                                    const dayjsEndDate = dayjs(getValues('endDate'))
                                        .set('hour', parseInt(getValues('endDateHour')))
                                        .set('minute', parseInt(getValues('endDateMinute')));

                                    if ((!dayjsStartDate || !dayjsEndDate) && (dayjsStartDate || dayjsEndDate)) {
                                        return '시작일시와 종료일시를 모두 입력해야 합니다.';
                                    }

                                    if (dayjsStartDate && dayjsEndDate) {
                                        const isValid = dayjsStartDate.isBefore(dayjsEndDate) || dayjsStartDate.isSame(dayjsEndDate, 'minute');
                                        return isValid || '시작일시는 종료일시보다 빠르거나 같아야 합니다.';
                                    }
                                    return true;
                                },
                            }}
                        />
                        <Controller
                            render={({ field }) => (
                                <Select
                                    defaultValue={field.value}
                                    style={{ width: 200, height: 45, fontSize: 15, fontWeight: 500 }}
                                    onChange={(value) => {
                                        console.log('value : ', value);
                                        field.onChange(value);
                                        trigger('startDate');
                                        trigger('endDate');
                                    }}
                                    options={DATE_HOUR_OPTIONS.map((hour) => ({
                                        value: hour,
                                        label: hour,
                                    }))}
                                />
                            )}
                            name={'startDateHour'}
                            control={control}
                        />
                        시
                        <Controller
                            render={({ field }) => (
                                <Select
                                    defaultValue={field.value}
                                    style={{ width: 200, height: 45, fontSize: 15, fontWeight: 500 }}
                                    onChange={(value) => {
                                        console.log('value : ', value);
                                        field.onChange(value);
                                        trigger('startDate');
                                        trigger('endDate');
                                    }}
                                    options={DATE_MINUTE_OPTIONS.map((minute) => ({
                                        value: minute,
                                        label: minute,
                                    }))}
                                />
                            )}
                            name={'startDateMinute'}
                            control={control}
                        />
                        분
                    </FormSubField>
                    <FormSubField title="종료일시">
                        <Controller
                            name={'endDate'}
                            control={control}
                            render={
                                // @ts-ignore
                                ({ field }) => (
                                    <InputCalendar
                                        name="endDate"
                                        width="w-[340px]"
                                        defaultValue={field.value || ''}
                                        onChange={(value) => {
                                            field.onChange(dayjs(value).format('YYYY-MM-DD'));
                                            // endDate 값이 변경되면 양쪽 필드 모두 유효성 검사
                                            trigger('startDate');
                                            trigger('endDate');
                                        }}
                                    />
                                )
                            }
                            rules={{
                                validate: () => {
                                    const dayjsStartDate = dayjs(getValues('startDate'))
                                        .set('hour', parseInt(getValues('startDateHour')))
                                        .set('minute', parseInt(getValues('startDateMinute')));

                                    const dayjsEndDate = dayjs(getValues('endDate'))
                                        .set('hour', parseInt(getValues('endDateHour')))
                                        .set('minute', parseInt(getValues('endDateMinute')));

                                    if ((!dayjsStartDate || !dayjsEndDate) && (dayjsStartDate || dayjsEndDate)) {
                                        return '시작일시와 종료일시를 모두 입력해야 합니다.';
                                    }

                                    if (dayjsStartDate && dayjsEndDate) {
                                        const isValid = dayjsStartDate.isBefore(dayjsEndDate) || dayjsStartDate.isSame(dayjsEndDate, 'minute');
                                        return isValid || '시작일시는 종료일시보다 빠르거나 같아야 합니다.';
                                    }
                                    return true;
                                },
                            }}
                        />
                        <Controller
                            render={({ field }) => (
                                <Select
                                    defaultValue={field.value}
                                    style={{ width: 200, height: 45, fontSize: 15, fontWeight: 500 }}
                                    onChange={(value) => {
                                        console.log('value : ', value);
                                        field.onChange(value);
                                        trigger('startDate');
                                        trigger('endDate');
                                    }}
                                    options={DATE_HOUR_OPTIONS.map((hour) => ({
                                        value: hour,
                                        label: hour,
                                    }))}
                                />
                            )}
                            name={'endDateHour'}
                            control={control}
                        />
                        시
                        <Controller
                            render={({ field }) => (
                                <Select
                                    defaultValue={field.value}
                                    style={{ width: 200, height: 45, fontSize: 15, fontWeight: 500 }}
                                    onChange={(value) => {
                                        console.log('value : ', value);
                                        field.onChange(value);
                                        trigger('startDate');
                                        trigger('endDate');
                                    }}
                                    options={DATE_MINUTE_OPTIONS.map((minute) => ({
                                        value: minute,
                                        label: minute,
                                    }))}
                                />
                            )}
                            name={'endDateMinute'}
                            control={control}
                        />
                        분{errors.endDate?.message && <span className="p-[10px] text-sm text-red-500">{errors.endDate.message}</span>}
                    </FormSubField>
                </div>
            </FormField>

            <FormField label="회의장소" isRequired>
                <Controller
                    render={({ field }) => (
                        <Input
                            name={'location'}
                            value={field.value}
                            placeholder={'장소를 입력해주세요.'}
                            className="w-[520px]"
                            onChange={(e) => {
                                field.onChange(e.target.value);
                                console.log('value : ', e.target.value);
                            }}
                        />
                    )}
                    name={'location'}
                    control={control}
                    rules={{
                        required: '장소를 입력해주세요.',
                    }}
                />
                {errors.location?.message && <span className="p-[10px] text-sm text-red-500">{errors.location.message}</span>}
            </FormField>

            <FormField label="회의안건" isRequired>
                <Controller
                    render={({ field }) => (
                        <Textarea
                            name={'summary'}
                            value={field.value}
                            placeholder={'회의 안건을 입력해주세요. 웹 에디터 영역'}
                            className="w-[520px]"
                            height="h-[210px]"
                            onChange={(e) => {
                                field.onChange(e.target.value);
                                console.log('value : ', e.target.value);
                            }}
                        />
                    )}
                    name={'summary'}
                    control={control}
                    rules={{
                        required: '안건을 입력해주세요.',
                        validate: (summary) => {
                            if (summary.length > 1300) return '1300자를 넘어서는 안됩니다.';
                            return true;
                        },
                    }}
                />
                {errors.summary?.message && <span className="p-[10px] text-sm text-red-500">{errors.summary.message}</span>}
            </FormField>
            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      //@ts-ignore
                      onDelete: handleDelete,
                      state: state,
                  })
                : children}
        </form>
    );
};

export default FormSection;
