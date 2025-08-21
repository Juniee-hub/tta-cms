'use client';
import LoadingDialog from '@/components/common/form/Loading';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { COUNT_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';
import { useQuery } from '@tanstack/react-query';
import { Select } from 'antd';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { SearchType } from '.';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: (data: SearchType) => void; // ★ 값 받게 수정
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const { control, handleSubmit, reset } = useForm<SearchType>({
        defaultValues: searchState,
    });

    // 외부 state 변경 시 RHF 값 동기화
    useEffect(() => {
        reset(searchState);
    }, [searchState, reset]);

    const { data: filterData, isLoading: filterIsLoading } = useQuery({
        queryKey: ['forum-news', 'filter'],
        queryFn: async () => {
            const res = await axios(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/managers/filters`);
            return (res.data.data.filterList as Array<{ codeId: number; codeName: string }>) ?? [];
        },
        staleTime: 1000 * 60 * 60 * 24,
        gcTime: 1000 * 60 * 60 * 24 * 7,
    });

    if (filterIsLoading) return <LoadingDialog isLoading />;

    // ★ handleSubmit이 values를 부모 onSubmit으로 전달
    const submitHandler = (values: SearchType) => {
        onSubmit(values);
    };

    return (
        <form className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_20px]" onSubmit={handleSubmit(submitHandler)}>
            <div className="flex h-11 items-center justify-center gap-[10px]">
                <div className="flex h-11 w-[1036px] items-center gap-[10px]">
                    {/* Select: 기술분야 (필요 시 value 매핑 주의) */}
                    <Controller
                        name="type"
                        control={control}
                        render={({ field }) => (
                            <Select
                                placeholder="기술분야"
                                className="h-[44px] w-[150px]"
                                showSearch
                                allowClear
                                optionFilterProp="label"
                                value={field.value || undefined} // '' -> undefined로 표시
                                onChange={(v) => {
                                    const next = v == null ? '' : String(v);
                                    field.onChange(next);
                                    // onSearchChange('type', next);
                                }}
                                options={filterData?.map((item) => ({
                                    value: String(item.codeId), // RHF를 string으로 맞춤
                                    label: item.codeName,
                                }))}
                            />
                        )}
                    />

                    {/* 검색어 */}
                    <Controller
                        name="searchValue"
                        control={control}
                        render={({ field }) => (
                            <Input
                                {...field}
                                placeholder="검색어를 입력하세요."
                                className="w-[600px]"
                                value={field.value ?? ''}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    field.onChange(e.target.value);
                                    // onSearchChange('searchValue', e.target.value);
                                }}
                            />
                        )}
                    />

                    {/* 개수 */}
                    <Controller
                        name="count"
                        control={control}
                        render={({ field }) => (
                            <Dropdown
                                width="w-[160px]"
                                label={field.value}
                                items={COUNT_DROPDOWN_ITEMS}
                                currentValue={field.value}
                                onChangeValue={(value: string) => {
                                    field.onChange(value);
                                    // onSearchChange('count', value);
                                }}
                            />
                        )}
                    />

                    <Button width="w-[86px]" type="submit" variant="navy" fontWeight="bold">
                        검색
                    </Button>
                </div>
            </div>
        </form>
    );
};

export default SearchSection;
