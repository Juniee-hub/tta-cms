import { SearchCondition } from '.';
import { Controller, useForm } from 'react-hook-form';
import Input from '@/components/ui/new-cms/Input';
import React from 'react';

interface Props {
    onSubmit: (data: SearchCondition) => void;
    [key: string]: any;
}

const SearchSection = ({ onSubmit, keyword, startDate, endDate }: Props) => {
    const {
        handleSubmit,
        control,
        formState: { errors },
        getValues,
        trigger,
    } = useForm<SearchCondition>({
        defaultValues: {
            keyword,
            startDate,
            endDate,
        },
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 flex w-full items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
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
