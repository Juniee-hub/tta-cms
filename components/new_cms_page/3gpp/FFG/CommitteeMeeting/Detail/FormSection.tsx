import React, { useEffect, useRef, useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import { Controller, useForm } from 'react-hook-form';
import dayjs from 'dayjs';
import { message, Select } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import { uniqId } from '@/lib/functions';
import DEXT5Editor from '@/components/Dext5EditorWrapper';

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
    const usePath = usePathname();
    const stdScheduleId = usePath?.split('/').slice(-1)[0];

    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const queryClient = useQueryClient();

    // 웹 에디터
    const [editorLoad, setEditorLoad] = useState(false);
    const [isContentSet, setIsContentSet] = useState(false);
    const editorIdRef = useRef(`dext5-editor_ffgMeetingForm${uniqId()}`);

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

    useEffect(() => {
        //DEXT5Editor Content 내용 추가하기
        if (editorLoad && apiResponse?.summary && !isContentSet) {
            // DEXT5Editor Load 여부 지속적으로 체크
            const interval = setInterval(() => {
                const DEXT5 = (window as any).DEXT5;

                if (DEXT5?.SetBodyValue) {
                    // DEXT5Editor Load 되었으면 값 세팅
                    DEXT5.SetBodyValue(apiResponse?.summary, editorIdRef.current);
                    setIsContentSet(true);
                    clearInterval(interval);
                }
            }, 300);

            setTimeout(() => {
                clearInterval(interval);
            }, 5000);

            return () => clearInterval(interval);
        }
    }, [editorLoad, apiResponse, isContentSet]);

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
    };

    const onSubmit = async (data: FormData) => {
        // 1. DEXT5Editor의 값 수동으로 가져오기
        const editorValue = (window as any).DEXT5?.getBodyValue(editorIdRef.current);

        const reqDTO = {
            stdScheduleId: isNaN(Number(stdScheduleId)) ? null : stdScheduleId,
            sessionSeq: Number(data.sessionSeq),
            title: data.title,
            startDate: `${dayjs(data.startDate).format('YYYY-MM-DD')}T${data.startDateHour}:${data.startDateMinute}:00`,
            endDate: `${dayjs(data.endDate).format('YYYY-MM-DD')}T${data.endDateHour}:${data.endDateMinute}:00`,
            location: data.location,
            summary: editorValue,
        };

        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/std-schedules/ffg/${state === 'create' ? 'create' : 'update'}`;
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
                    queryClient.invalidateQueries(['ffg-schedules']);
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

    const handleDelete = async () => {
        console.log('삭제 로직');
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
                    queryClient.invalidateQueries(['ffg-schedules']);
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
                    queryClient.invalidateQueries(['ffg-schedules']);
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

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)} id={'ffg-schedule-form'}>
            {contextHolder}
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
            <FormField label="일정명" isRequired>
                <Controller
                    render={({ field }) => (
                        <Input
                            name={'title'}
                            value={field.value}
                            placeholder={'일정명을 입력해주세요.'}
                            className="w-[520px]"
                            onChange={(e) => {
                                field.onChange(e.target.value);
                                console.log('value : ', e.target.value);
                            }}
                        />
                    )}
                    name={'title'}
                    control={control}
                    rules={{
                        required: '일정명을 입력해주세요.',
                    }}
                />
                {errors.title?.message && <span className="p-[10px] text-sm text-red-500">{errors.title.message}</span>}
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
                                    value={field.value}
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
                                    value={field.value}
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
                                    value={field.value}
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
                                    value={field.value}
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
                        <div className={'w-2/3'}>
                            <DEXT5Editor
                                id={editorIdRef.current}
                                config={config}
                                readOnly={false}
                                onLoaded={() => {
                                    setEditorLoad(true);
                                }}
                            />
                        </div>
                    )}
                    name={'summary'}
                    control={control}
                />
                {errors.summary?.message && <span className="p-[10px] text-sm text-red-500">{errors.summary.message}</span>}
            </FormField>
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
