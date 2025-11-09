import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { STANDARDIZATION_EXPERT_ACTIVITIES } from '@/lib/data/ise/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            onSubmit();
        }
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">정렬</h3>
                <Dropdown
                    label={searchState.sortCount}
                    width="w-[160px]"
                    items={STANDARDIZATION_EXPERT_ACTIVITIES.SORT_COUNT}
                    currentValue={searchState.sortCount}
                    onChangeValue={(value) => onSearchChange('sortCount', value)}
                />
                <Dropdown
                    label={searchState.sortType}
                    width="w-[160px]"
                    items={STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_ACTIVITY_PLAN.SORT_TYPE}
                    currentValue={searchState.sortType}
                    onChangeValue={(value) => onSearchChange('sortType', value)}
                />
                <Dropdown
                    label={searchState.sortOption}
                    width="w-[160px]"
                    items={STANDARDIZATION_EXPERT_ACTIVITIES.SORT_OPTION}
                    currentValue={searchState.sortOption}
                    onChangeValue={(value) => onSearchChange('sortOption', value)}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                <Dropdown
                    label={searchState.type}
                    width="w-[160px]"
                    items={STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_ACTIVITY_PLAN.TYPE}
                    currentValue={searchState.type}
                    onChangeValue={(value) => onSearchChange('type', value)}
                />
                <Input
                    name="searchValue"
                    placeholder="검색어를 입력하세요."
                    className="flex-[1_0_0]"
                    value={searchState.searchValue}
                    onChange={(e) => onSearchChange('searchValue', e.target.value)}
                    onKeyDown={handleKeyPress}
                />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
