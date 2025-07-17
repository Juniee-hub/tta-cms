import { SearchType } from '.';
import { ADMIN_MANAGEMENT_DROPDOWN_ITEMS, COUNT_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    return (
        <section className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex h-11 items-center justify-center gap-[10px]">
                <div className="flex h-11 w-[1036px] items-center gap-[10px]">
                    <Dropdown
                        width="w-[160px]"
                        label={searchState.type}
                        items={ADMIN_MANAGEMENT_DROPDOWN_ITEMS}
                        currentValue={searchState.type}
                        onChangeValue={(value) => onSearchChange('type', value)}
                    />
                    <Input name="searchValue" placeholder="검색어를 입력하세요." className="w-[600px]" />
                    <Dropdown width="w-[160px]" label={searchState.count} items={COUNT_DROPDOWN_ITEMS} currentValue={searchState.count} onChangeValue={(value) => onSearchChange('count', value)} />
                    <Button width="w-[86px]" onClick={onSubmit} variant="navy" fontWeight="bold">
                        검색
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default SearchSection;
