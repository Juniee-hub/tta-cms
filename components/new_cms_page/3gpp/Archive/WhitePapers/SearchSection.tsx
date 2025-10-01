import { SearchCondition } from '.';
import { Controller, useForm } from 'react-hook-form';
import { Select } from 'antd';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import dayjs from 'dayjs';
import React from 'react';
import Input from '@/components/ui/new-cms/Input';

interface Props {
    onSubmit: (data: SearchCondition) => void;
    [key: string]: any;
}

const SearchSection = ({ onSubmit, dataType, keyword, startDate, endDate }: Props) => {
    const {
        handleSubmit,
        control,
        formState: { errors },
        getValues,
        trigger,
    } = useForm<SearchCondition>({
        defaultValues: {
            keyword,
            dataType,
            startDate,
            endDate,
        },
    });

    const dataTypeDropdown = [
        {
            label: '전체',
            value: '',
        },
        {
            label: 'File',
            value: 'FILE',
        },
        {
            label: 'Link',
            value: 'LINK',
        },
    ];

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 flex flex-[1_0_0] flex-col justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className={'flex h-11 w-full items-center gap-[20px]'}>
                <div className="flex items-center">
                    <h3 className="w-[50px] text-[15px] font-bold">구분</h3>
                    <Controller
                        name={'dataType'}
                        control={control}
                        render={({ field }) => (
                            <Select
                                {...field}
                                className={'h-[44px] w-[200px]'}
                                placeholder={'선택'}
                                options={dataTypeDropdown}
                                onChange={(value) => {
                                    field.onChange(value);
                                    console.log('value: ', value);
                                }}
                            />
                        )}
                    />
                </div>
                <div className="flex items-center gap-[10px]">
                    <h3 className="w-[40px] text-[15px] font-bold">등록일</h3>
                    <Controller
                        name={'startDate'}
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
                                        trigger('startDate');
                                        trigger('endDate');
                                    }}
                                />
                            )
                        }
                        rules={{
                            validate: (value) => {
                                const endDateValue = getValues('endDate');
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
                        name={'endDate'}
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
                                        trigger('startDate');
                                        trigger('endDate');
                                    }}
                                />
                            )
                        }
                        rules={{
                            validate: (value) => {
                                const startDateValue = getValues('startDate');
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
                    {errors.startDate?.message && <span className="p-[10px] text-sm text-red-500">{errors.startDate.message}</span>}
                </div>
            </div>
            <div className="flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE]">
                <h3 className="w-[40px] text-[15px] font-bold">제목</h3>
                <Controller
                    render={({ field }) => (
                        <Input
                            name={'keyword'}
                            value={field.value}
                            placeholder={'검색어를 입력해주세요.'}
                            className="w-[600px]"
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
