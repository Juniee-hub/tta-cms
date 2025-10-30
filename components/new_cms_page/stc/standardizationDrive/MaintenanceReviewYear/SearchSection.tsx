import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchContainer } from '@/components/new_cms/stc/container';
import { SearchType } from '.';
import Label from '@/components/new_cms/common/form/Label';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: any) => void;
}

const SearchSection = ({ searchState, onSearchChange }: Props) => {
    const onChangeDropdownLabel = (label: string, currentValue: string) => {
        return `${currentValue !== label ? currentValue : label}`;
    };
    const styles = { horizontalBar: `w-[1px] h-[34px] bg-[#d9d9d9]` };

    function onMakeYearDropDownItems() {
        let arr: number[] = [];
        for (let i = 1994; i <= 2025; i++) {
            arr.push(i);
        }
        arr.sort((a, b) => b - a);
        return arr;
    }
    const YEAR_CATE_DROPDOWN_ITEMS = onMakeYearDropDownItems();

    return (
        <SearchContainer>
            <Label text="기술위원회 제출년도" width="w-auto" className="font-bold" />
            <Dropdown
                label={onChangeDropdownLabel('선택', searchState.year)}
                items={YEAR_CATE_DROPDOWN_ITEMS}
                currentValue={searchState.year}
                onChangeValue={(value) => onSearchChange('year', value)}
                className="h-[44px] min-w-[250px] max-w-[250px]"
            />
        </SearchContainer>
    );
};

export default SearchSection;
