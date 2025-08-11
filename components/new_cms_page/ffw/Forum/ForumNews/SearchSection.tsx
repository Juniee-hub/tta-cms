'use client';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import axios from '@/lib/axios';
import {
    COUNT_DROPDOWN_ITEMS,
    SCOPE_DROPDOWN_ITEMS,
    STATE_DROPDOWN_ITEMS,
    TYPE_DROPDOWN_ITEMS
} from '@/lib/data/ffw/dropdown';
import { useQuery } from '@tanstack/react-query';
import { Select } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import { SearchType } from '.';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

export const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const inputRef = useRef<HTMLInputElement>(null);
    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const [localValue, setLocalValue] = useState(searchState.searchValue);

    const { data: filterData, isLoading: filterIsLoading } = useQuery({
        queryKey: ['forum-news', 'filter'],
        queryFn: async () => {
            const response = await axios(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/newss/form-filters`);
            return await response.data.data;
        },
        staleTime: 1000 * 60 * 60 * 24, // 24시간
        gcTime: 1000 * 60 * 60 * 24 * 7, // 7일
    });

    const handleSearchClick = () => {
        onSearchChange('searchValue', localValue);
        onSubmit();
    };

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    if (filterIsLoading) return <></>;

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex h-11 w-[790px] items-center gap-[10px]">
                <Dropdown label={labelHandler('국내/외', searchState.scope)} items={SCOPE_DROPDOWN_ITEMS} currentValue={searchState.scope} onChangeValue={(value) => onSearchChange('scope', value)} />
                <Select
                    placeholder="기술분야"
                    value={searchState.tech || undefined}
                    onChange={(value) => onSearchChange('tech', value)}
                    className={'h-[44px] w-[150px]'}
                    showSearch
                    allowClear
                    optionFilterProp="label"
                    options={filterData.forumAreaTypes.map((item) => ({ value: item.codeId, label: item.codeName }))}
                />
                <Dropdown label={labelHandler('행사/뉴스', searchState.type)} items={TYPE_DROPDOWN_ITEMS} currentValue={searchState.type} onChangeValue={(value) => onSearchChange('type', value)} />
                <Select
                    placeholder="기구명"
                    value={searchState.org || undefined}
                    onChange={(value) => onSearchChange('org', value)}
                    className={'h-[44px] w-[150px]'}
                    showSearch
                    allowClear
                    optionFilterProp="label"
                    options={filterData.orgTypes.map((item) => ({ value: item.codeId, label: item.codeName }))}
                />
                <Dropdown label={labelHandler('상태', searchState.state)} items={STATE_DROPDOWN_ITEMS} currentValue={searchState.state} onChangeValue={(value) => onSearchChange('state', value)} />
            </div>
            <div className="h-10 w-[1px] bg-[#D9D9D9]" />
            <div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="검색어를 입력하세요."
                    className="flex w-[509px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                    value={localValue}
                    onChange={(e) => setLocalValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSearchClick();
                        }
                    }}
                />
                <Dropdown label={labelHandler('10', searchState.count)} items={COUNT_DROPDOWN_ITEMS} currentValue={searchState.count} onChangeValue={(value) => onSearchChange('count', value)} />
                <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={handleSearchClick}>
                    검색
                </button>
            </div>
        </section>
    );
};
