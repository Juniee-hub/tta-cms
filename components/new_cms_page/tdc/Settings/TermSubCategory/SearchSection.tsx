import { SearchType } from '.';
import { TERM } from '@/lib/data/tdc/dropdown';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    return (
        <section className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
                <Dropdown label={searchState.category} items={TERM.MAIN_CATEGORY} currentValue={searchState.category} onChangeValue={(value) => onSearchChange('category', value)} width="w-[160px]" />
                <Input name="searchValue" placeholder="검색어를 입력하세요." className="w-[510px]" value={searchState.searchValue} onChange={(e) => onSearchChange('searchValue', e.target.value)} />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
