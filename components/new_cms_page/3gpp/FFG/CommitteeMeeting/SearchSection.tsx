import { SearchCondition } from '.';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { Controller, useForm } from 'react-hook-form';
import dayjs from 'dayjs';
import Input from '@/components/ui/new-cms/Input';
import React from 'react';

interface Props {
    onSubmit: (data: SearchCondition) => void;
    [key: string]: any;
}

const SearchSection = ({ onSubmit, keyword, mStartDate, mEndDate, cStartDate, cEndDate }: Props) => {
    const {
        handleSubmit,
        control,
        formState: { errors },
        getValues,
        trigger,
    } = useForm<SearchCondition>({
        defaultValues: {
            keyword,
            mStartDate,
            mEndDate,
            cStartDate,
            cEndDate,
        },
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex-[1_0_0]items-center mt-5 flex flex-col justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
                <h3 className="w-[60px] text-[15px] font-bold">회의기간</h3>
                <Controller
                    name={'mStartDate'}
                    control={control}
                    render={
                        // @ts-ignore
                        ({ field }) => (
                            <InputCalendar
                                name="startDate"
                                width="w-[200px]"
                                defaultValue={field.value || ''}
                                onChange={(value) => {
                                    field.onChange(value);
                                    // startDate 값이 변경되면 양쪽 필드 모두 유효성 검사
                                    trigger('mStartDate');
                                    trigger('mEndDate');
                                }}
                            />
                        )
                    }
                    rules={{
                        validate: (value) => {
                            const endDateValue = getValues('mEndDate');
                            if ((!value || !endDateValue) && (value || endDateValue)) {
                                return '시작일시와 종료일시를 모두 입력해야 합니다.';
                            }
                            if (value && endDateValue) {
                                const isValid = dayjs(value).isBefore(dayjs(endDateValue)) || dayjs(value).isSame(dayjs(endDateValue), 'day');
                                return isValid || '시작일시는 종료일시보다 빠르거나 같아야 합니다.';
                            }
                            return true;
                        },
                    }}
                />
                ~
                <Controller
                    name={'mEndDate'}
                    control={control}
                    render={
                        // @ts-ignore
                        ({ field }) => (
                            <InputCalendar
                                name="endDate"
                                width="w-[200px]"
                                defaultValue={field.value || ''}
                                onChange={(value) => {
                                    field.onChange(value);
                                    // endDate 값이 변경되면 양쪽 필드 모두 유효성 검사
                                    trigger('mStartDate');
                                    trigger('mEndDate');
                                }}
                            />
                        )
                    }
                    rules={{
                        validate: (value) => {
                            const startDateValue = getValues('mStartDate');
                            if ((!value || !startDateValue) && (value || startDateValue)) {
                                return '시작일시와 종료일시를 모두 입력해야 합니다.';
                            }
                            if (value && startDateValue) {
                                const isValid = dayjs(value).isAfter(dayjs(startDateValue)) || dayjs(value).isSame(dayjs(startDateValue), 'day');
                                return isValid || '종료일시는 시작일시보다 빠르거나 같아야 합니다.';
                            }
                            return true;
                        },
                    }}
                />
                {errors.mStartDate?.message && <span className="p-[10px] text-sm text-red-500">{errors.mStartDate.message}</span>}
            </div>
            <div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
                <h3 className="w-[60px] text-[15px] font-bold">등록일</h3>
                <Controller
                    name={'cStartDate'}
                    control={control}
                    render={
                        // @ts-ignore
                        ({ field }) => (
                            <InputCalendar
                                name="cStartDate"
                                width="w-[200px]"
                                defaultValue={field.value || ''}
                                onChange={(value) => {
                                    field.onChange(value);
                                    // startDate 값이 변경되면 양쪽 필드 모두 유효성 검사
                                    trigger('cStartDate');
                                    trigger('cEndDate');
                                }}
                            />
                        )
                    }
                    rules={{
                        validate: (value) => {
                            const endDateValue = getValues('cEndDate');
                            if ((!value || !endDateValue) && (value || endDateValue)) {
                                return '시작일시와 종료일시를 모두 입력해야 합니다.';
                            }
                            if (value && endDateValue) {
                                const isValid = dayjs(value).isBefore(dayjs(endDateValue)) || dayjs(value).isSame(dayjs(endDateValue), 'day');
                                return isValid || '시작일시는 종료일시보다 빠르거나 같아야 합니다.';
                            }
                            return true;
                        },
                    }}
                />
                ~
                <Controller
                    name={'cEndDate'}
                    control={control}
                    render={
                        // @ts-ignore
                        ({ field }) => (
                            <InputCalendar
                                name="cEndDate"
                                width="w-[200px]"
                                defaultValue={field.value || ''}
                                onChange={(value) => {
                                    field.onChange(value);
                                    // endDate 값이 변경되면 양쪽 필드 모두 유효성 검사
                                    trigger('cStartDate');
                                    trigger('cEndDate');
                                }}
                            />
                        )
                    }
                    rules={{
                        validate: (value) => {
                            const startDateValue = getValues('cStartDate');
                            if ((!value || !startDateValue) && (value || startDateValue)) {
                                return '시작일시와 종료일시를 모두 입력해야 합니다.';
                            }
                            if (value && startDateValue) {
                                const isValid = dayjs(value).isAfter(dayjs(startDateValue)) || dayjs(value).isSame(dayjs(startDateValue), 'day');
                                return isValid || '종료일시는 시작일시보다 빠르거나 같아야 합니다.';
                            }
                            return true;
                        },
                    }}
                />
                {errors.cStartDate?.message && <span className="p-[10px] text-sm text-red-500">{errors.cStartDate.message}</span>}
            </div>
            <div className={'flex h-11 flex-[1_0_0] items-center gap-[10px]'}>
                <h3 className="w-[60px] text-[15px] font-bold">검색어</h3>
                <Controller
                    render={({ field }) => (
                        <Input
                            name={'keyword'}
                            value={field.value}
                            placeholder={'검색어를 입력해주세요.'}
                            className="w-[440px]"
                            onChange={(e) => {
                                field.onChange(e.target.value);
                                console.log('value : ', e.target.value);
                            }}
                        />
                    )}
                    name={'keyword'}
                    control={control}
                />
                <button type={'submit'} className="flex items-center justify-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white">
                    검색
                </button>
            </div>
        </form>
    );
};

export default SearchSection;
