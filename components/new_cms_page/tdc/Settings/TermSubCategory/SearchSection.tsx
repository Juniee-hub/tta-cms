import { SearchType } from '.';
import { TERM } from '@/lib/data/tdc/dropdown';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';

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
                <input
                    type="text"
                    placeholder="검색어를 입력하세요."
                    className="flex w-[550px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                    value={searchState.searchValue}
                    onChange={(e) => onSearchChange('searchValue', e.target.value)}
                />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
