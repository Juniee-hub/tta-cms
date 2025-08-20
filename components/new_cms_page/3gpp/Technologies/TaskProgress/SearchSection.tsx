'use client';

import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';

import { SearchType } from '.';
import { useEffect } from 'react';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            if (e.key === 'Enter') {
                onSubmit();
            }
        };

        document.addEventListener('keypress', handleKeyPress);
        return () => {
            document.removeEventListener('keypress', handleKeyPress);
        };
    }, [onSubmit]);

    return (
        <section className="mt-5 flex w-full items-center justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <h3 className="text-[15px] font-bold">검색</h3>
            <Input name="searchValue" placeholder="검색어를 입력하세요." value={searchState.searchValue} onChange={(e) => onSearchChange('searchValue', e.target.value)} className="w-[710px]" />
            <Button width="w-[86px]" variant="navy" onClick={onSubmit}>
                검색
            </Button>
        </section>
    );
};

export default SearchSection;
