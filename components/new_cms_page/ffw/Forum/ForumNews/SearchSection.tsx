'use client';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import SearchDropdown from '@/components/new_cms/common/dropdown/SearchDropdown';
import { COUNT_DROPDOWN_ITEMS, ORG_DROPDOWN_ITEMS, SCOPE_DROPDOWN_ITEMS, STATE_DROPDOWN_ITEMS, TECH_DROPDOWN_ITEMS, TYPE_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';
import { useEffect, useRef, useState } from 'react';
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

    const handleSearchClick = () => {
        onSearchChange('searchValue', localValue);
        onSubmit();
    };

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex h-11 w-[790px] items-center gap-[10px]">
                <Dropdown label={labelHandler('국내/외', searchState.scope)} items={SCOPE_DROPDOWN_ITEMS} currentValue={searchState.scope} onChangeValue={(value) => onSearchChange('scope', value)} />
                <Dropdown label={labelHandler('기술분야', searchState.tech)} items={TECH_DROPDOWN_ITEMS} currentValue={searchState.tech} onChangeValue={(value) => onSearchChange('tech', value)} />
                <Dropdown label={labelHandler('행사/뉴스', searchState.type)} items={TYPE_DROPDOWN_ITEMS} currentValue={searchState.type} onChangeValue={(value) => onSearchChange('type', value)} />
                <SearchDropdown label={labelHandler('기구명', searchState.org)} items={ORG_DROPDOWN_ITEMS} currentValue={searchState.org} onChangeValue={(value) => onSearchChange('org', value)} />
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
