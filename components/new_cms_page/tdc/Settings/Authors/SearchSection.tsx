import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import { FormEvent } from 'react';
import { SearchType } from '.';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <form onSubmit={handleSubmit} className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
                <Input name="searchValue" placeholder="검색어를 입력하세요." className="w-[510px]" value={searchState.searchValue} onChange={(e) => onSearchChange('searchValue', e.target.value)} />
                <Button type="submit" width="w-[86px]" variant="navy" fontWeight="bold">
                    검색
                </Button>
            </form>
        </section>
    );
};

export default SearchSection;
