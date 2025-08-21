'use client';

import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { SearchCondition } from '.';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import { Controller, useForm } from 'react-hook-form';
import Input from '@/components/ui/new-cms/Input';
import React from 'react';
import { Select } from 'antd';
import dayjs from 'dayjs';

interface Props {
    onSubmit: (data: SearchCondition) => Promise<void>;
    [key: string]: any;
}

const SearchSection = ({ onSubmit, state, groupSeq, type, isHostedByTta, keyword, startDate, endDate }: Props) => {
    // Get and reproduce WORKING GROUP
    const { data: wgApiResponse, isLoading } = useQuery({
        queryKey: ['workingGroupApiResponse', 'searchSection'],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/std-schedules/filters`;
            const response = await axios.get(apiUrl);

            return response.data.data.techGroupList;
        },
    });

    const trimmedWgDropdown =
        wgApiResponse?.map((wg) => ({
            value: wg.groupSeq,
            label: wg.relatedOrg,
        })) || [];

    const wgDropdown = [{ label: '전체', value: '' }, ...trimmedWgDropdown];

    const meetingStates = [
        { label: '전체', value: '' },
        { label: '예정', value: '예정' },
        { label: '진행중', value: '진행중' },
        { label: '종료', value: '종료' },
        { label: '취소', value: '취소' },
    ];
    const isHostedByTtaDropdown = [
        { label: '전체', value: '' },
        { label: '주최', value: 'Y' },
        { label: '미주최', value: 'N' },
    ];

    const classificationDropdown = [
        { label: '전체', value: '' },
        { label: 'Face To Face', value: 'Face To Face' },
        { label: 'Online', value: 'Online' },
    ];
    // Search Form By React Hook Form
    const {
        handleSubmit,
        control,
        formState: { errors },
        getValues,
        setError,
        clearErrors,
        trigger,
    } = useForm<SearchCondition>({
        defaultValues: {
            state,
            groupSeq,
            type,
            isHostedByTta,
            keyword,
            startDate,
            endDate,
        },
        mode: 'onChange',
    });

    if (isLoading) return <LoadingDialog isLoading={true}></LoadingDialog>;

    // const watchedStartDate = watch('startDate');
    // const watchedEndDate = watch('endDate');

    // @ts-ignore
    return (
        <form id={'meeting-search-form'} onSubmit={handleSubmit(onSubmit)}>
            <section className="mt-5 flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
                <h3 className="text-[15px] font-bold">상태</h3>
                <Controller
                    render={({ field }) => (
                        <Select
                            {...field}
                            className={'h-[44px] w-[230px]'}
                            placeholder={'선택'}
                            options={meetingStates}
                            onChange={(value) => {
                                field.onChange(value);
                                console.log('value: ', value);
                            }}
                        />
                    )}
                    name={'state'}
                    control={control}
                />

                <div className="mx-5 h-10 w-[1px] bg-[#D9D9D9]" />
                <h3 className="w-[83px] text-[15px] font-bold">워킹그룹</h3>
                <Controller
                    render={({ field }) => (
                        <Select
                            {...field}
                            className={'h-[44px] w-[230px]'}
                            placeholder={'선택'}
                            options={!isLoading ? wgDropdown : []}
                            onChange={(value) => {
                                field.onChange(value);
                                console.log('value: ', value);
                            }}
                        />
                    )}
                    name={'groupSeq'}
                    control={control}
                />
                <div className="mx-5 h-10 w-[1px] bg-[#D9D9D9]" />
                <div className="flex w-[535px] items-center gap-2">
                    <h3 className="text-[15px] font-bold">Meeting Date</h3>
                    <Controller
                        name={'startDate'}
                        control={control}
                        render={({ field }) => (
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
                        )}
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
                        render={({ field }) => (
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
                        )}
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
                </div>
                {errors.startDate?.message && <span className="p-[10px] text-sm text-red-500">{errors.startDate.message}</span>}
            </section>

            <div className="flex flex-[1_0_0] bg-[#ECF2FE]">
                <div className="mx-5 w-full border-t border-[#CDD1D0]" />
            </div>

            <section className="flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
                <h3 className="text-[15px] font-bold">구분</h3>
                <Controller
                    render={({ field }) => (
                        <Select
                            {...field}
                            className={'h-[44px] w-[230px]'}
                            placeholder={'선택'}
                            options={classificationDropdown}
                            onChange={(value) => {
                                field.onChange(value);
                                console.log('value: ', value);
                            }}
                        />
                    )}
                    name={'type'}
                    control={control}
                />
                <div className="mx-5 h-10 w-[1px] bg-[#D9D9D9]" />
                <h3 className="text-[15px] font-bold">TTA 주최여부</h3>
                <Controller
                    render={({ field }) => (
                        <Select
                            {...field}
                            className={'h-[44px] w-[230px]'}
                            placeholder={'선택'}
                            options={isHostedByTtaDropdown}
                            onChange={(value) => {
                                field.onChange(value);
                                console.log('value: ', value);
                            }}
                        />
                    )}
                    name={'isHostedByTta'}
                    control={control}
                />
                <div className="mx-5 h-10 w-[1px] bg-[#D9D9D9]" />
                <div className="flex h-11 items-center justify-center gap-[10px]">
                    <div className="flex h-11 w-[566px] items-center gap-[10px]">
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
                        <button
                            className="flex w-1/6 items-center justify-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white"
                            //@ts-ignore
                            onSubmit={onSubmit}
                        >
                            검색
                        </button>
                    </div>
                </div>
            </section>
        </form>
    );
};

export default SearchSection;
