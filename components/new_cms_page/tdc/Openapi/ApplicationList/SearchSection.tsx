import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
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
        <section className="mt-5 bg-[#ECF2FE] p-[16px_20px]">
            <form onSubmit={handleSubmit} className="flex h-11 w-[776px] items-center gap-[10px]">
                <Dropdown label={searchState.type} items={['이름', '아이디']} currentValue={searchState.type} onChangeValue={(value) => onSearchChange('type', value)} />
                <Input name="searchValue" placeholder="검색어를 입력하세요." className="w-[510px]" value={searchState.searchValue} onChange={(e) => onSearchChange('searchValue', e.target.value)} />
                <Button type={'submit'} width="w-[86px]" fontWeight="bold" variant="navy" onClick={onSubmit}>
                    검색
                </Button>
            </form>
        </section>
    );
};

export default SearchSection;
