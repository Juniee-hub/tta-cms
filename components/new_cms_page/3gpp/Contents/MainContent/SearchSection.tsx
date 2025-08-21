'use client';

import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import type { FormData } from '.';
import { Controller, useForm } from 'react-hook-form';
import { Select } from 'antd';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import dayjs from 'dayjs';
import React from 'react';

interface Props {
    onSubmit: (data: FormData) => Promise<void>;
    [key: string]: any;
}

const SearchSection = ({ onSubmit, category, contentsType, startDate, endDate, searchValue }: Props) => {
    const {
        handleSubmit,
        control,
        formState: { errors },
        reset,
        getValues,
        trigger,
    } = useForm<FormData>({
        defaultValues: {
            category,
            contentsType,
            startDate,
            endDate,
            searchValue,
        },
        mode: 'onChange',
    });

    const { data: categoryApiResponse, isLoading } = useQuery({
        queryKey: ['categoryApiResponse'],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/main-contents/filters`;
            const returnData = await axios.get(apiUrl);

            return returnData.data.data.categoryList;
        },
    });

    const trimmedCategoryDropdown =
        categoryApiResponse?.map((item) => ({
            value: item.categorySeq,
            label: item.categoryNm,
        })) || [];

    const categoryDropdown = [{ label: '전체', value: '' }, ...trimmedCategoryDropdown];

    const contentsTypeDropdown = [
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
        {
            label: 'Youtube',
            value: 'YOUTUBE',
        },
    ];

    if (isLoading)
        return (
            <>
                <LoadingDialog isLoading={true} />
            </>
        );

    // Original Code
    // const labelHandler = (label: string, currentValue: string) => {
    //     return `${currentValue !== '전체' ? currentValue : label}`;
    // };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <section className="mt-5 flex w-full items-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
                <div className="flex h-11 items-center gap-[10px]">
                    <h3 className="text-[15px] font-bold">분류</h3>
                    <Controller
                        name={'category'}
                        control={control}
                        render={({ field }) => (
                            <Select
                                {...field}
                                className={'h-[44px] w-[200px]'}
                                placeholder={'선택'}
                                options={!isLoading ? categoryDropdown : []}
                                onChange={(value) => {
                                    field.onChange(value);
                                    // console.log('value: ', value);
                                }}
                            />
                        )}
                    />
                    <h3 className="text-[15px] font-bold">구분</h3>
                    <Controller
                        name={'contentsType'}
                        control={control}
                        render={({ field }) => (
                            <Select
                                {...field}
                                className={'h-[44px] w-[200px]'}
                                placeholder={'선택'}
                                options={contentsTypeDropdown}
                                onChange={(value) => {
                                    field.onChange(value);
                                    // console.log('value: ', value);
                                }}
                            />
                        )}
                    />
                    <h3 className="text-[15px] font-bold">등록일</h3>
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
            </section>
            <div className="flex flex-[1_0_0] bg-[#ECF2FE]">
                <div className="mx-5 w-full border-t border-[#CDD1D0]" />
            </div>
            <section className="flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
                <h3 className="text-[15px] font-bold">제목</h3>
                <Controller
                    name={'searchValue'}
                    control={control}
                    render={({ field }) => (
                        <input
                            type="text"
                            placeholder="검색어를 입력하세요."
                            className="flex w-[820px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium focus:outline-none focus:ring-0"
                            {...field}
                        />
                    )}
                />
                <button type={'submit'} className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white">
                    검색
                </button>
            </section>
        </form>
    );
};

export default SearchSection;
