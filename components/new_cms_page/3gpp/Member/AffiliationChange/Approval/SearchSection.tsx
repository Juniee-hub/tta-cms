import { Controller, useForm } from 'react-hook-form';
import { SearchCondition } from '@/components/new_cms_page/3gpp/Member/Approval';
import { Select } from 'antd';
import Input from '@/components/ui/new-cms/Input';
import React from 'react';

interface Props {
    onSubmit: (data: SearchCondition) => void;
    [key: string]: any;
}

const SearchSection = ({ onSubmit, status, keyword }: Props) => {
    const {
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<SearchCondition>({
        defaultValues: {
            status,
            keyword,
        },
    });

    const statusTypes = [
        { label: '전체', value: '' },
        { label: '대기', value: 'C1' },
        { label: '승인', value: 'C2' },
        { label: '반려', value: 'C3' },
    ];

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex h-11 w-[236px] items-center gap-[10px]">
                <h3 className="w-[40px] text-[15px] font-bold">상태</h3>
                <Controller
                    render={({ field }) => (
                        <Select
                            {...field}
                            className={'h-[44px] w-[230px]'}
                            placeholder={'선택'}
                            options={statusTypes}
                            onChange={(value) => {
                                field.onChange(value);
                                console.log('value: ', value);
                            }}
                        />
                    )}
                    name={'status'}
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
