'use client';

import { SearchCondition } from '.';
import { Controller, useForm } from 'react-hook-form';
import React from 'react';
import { Select } from 'antd';
import Input from '@/components/ui/new-cms/Input';

interface Props {
    onSubmit: (data: SearchCondition) => void;
    [key: string]: any;
}

const SearchSection = ({ onSubmit, adminType, keyword }: Props) => {
    // NEW
    const {
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<SearchCondition>({
        defaultValues: {
            adminType,
            keyword,
        },
    });

    const adminTypes = [
        { label: '전체', value: '' },
        { label: '슈퍼 관리자', value: 'super' },
        { label: '관리자', value: 'general' },
    ];

    return (
        <form className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]" onSubmit={handleSubmit(onSubmit)}>
            <div className="flex h-11 w-[236px] items-center gap-[10px]">
                <h3 className="w-[40px] text-[15px] font-bold">유형</h3>
                <Controller
                    render={({ field }) => (
                        <Select
                            {...field}
                            className={'h-[44px] w-[230px]'}
                            placeholder={'선택'}
                            options={adminTypes}
                            onChange={(value) => {
                                field.onChange(value);
                                console.log('value: ', value);
                            }}
                        />
                    )}
                    name={'adminType'}
                    control={control}
                />
            </div>
            <div className="mx-[14px] h-10 w-[1px] bg-[#D9D9D9]" />
            <div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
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
