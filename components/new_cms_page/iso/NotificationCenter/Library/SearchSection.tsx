import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import { SearchType } from '.';
import { NOTIFICATION_CENTER } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    return (
        <>
            <section className="mt-5 flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex flex-[1_0_0] items-center gap-3">
                    <Dropdown
                        label={searchState.option}
                        items={NOTIFICATION_CENTER.SEARCH_OPTION}
                        currentValue={searchState.option}
                        onChangeValue={(value) => onSearchChange('option', value)}
                        width="w-[250px]"
                    />
                    <Input name="search" placeholder="검색어를 입력하세요." className="w-[770px]" />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                        검색
                    </Button>
                </div>
            </section>
        </>
    );
};

export default SearchSection;
