'use client';

import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import { SearchType } from '.';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    return (
        <section className="mt-4 flex items-center gap-3 bg-[#ECF2FE] p-[16px_34px] *:h-11">
            <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
            <Input
                name="searchValue"
                value={searchState.searchValue}
                onChange={(e) => onSearchChange('searchValue', e.target.value)}
                placeholder="검색어를 입력하세요"
                className="flex-[1_0_0]"
            />
            <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                검색
            </Button>
        </section>
    );
};

export default SearchSection;

