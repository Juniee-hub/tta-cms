'use client';

import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import { INQUIRY } from '@/lib/data/tdc/dropdown';
import { FormEvent } from 'react';
import { SearchType } from '.';

interface Props {
    searchState: SearchType; // draft 상태
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void; // 버튼/엔터로만 실행
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <section className="mt-5 bg-[#ECF2FE] p-[16px_20px]">
            <form onSubmit={handleSubmit} className="flex h-11 w-[776px] items-center gap-[10px]">
                <Dropdown label={searchState.type} items={INQUIRY.TYPE} currentValue={searchState.type} onChangeValue={(value) => onSearchChange('type', value)} />
                <Input
                    name="searchValue"
                    placeholder="검색어를 입력하세요."
                    className="flex w-[510px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                    value={searchState.searchValue}
                    onChange={(e) => onSearchChange('searchValue', e.target.value)}
                />
                <Button type="submit" width="w-[86px]" fontWeight="bold" variant="navy">
                    검색
                </Button>
            </form>
        </section>
    );
};

export default SearchSection;
