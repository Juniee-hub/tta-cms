import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchContainer, SearchInnerContainer } from '@/components/new_cms/stc/container';
import { SearchType } from '.';
import { ControlDateRangePicker } from '@/components/new_cms/stc/input';

import Button from '@/components/ui/new-cms/Button';
const RANGE_DROPDOWN_ITEMS = ['단체', '국가'];

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: any) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const onChangeDropdownLabel = (label: string, currentValue: string) => {
        return `${currentValue !== `` ? currentValue : label}`;
    };

    return (
        <SearchContainer>
            <SearchInnerContainer>
                <Dropdown
                    label={onChangeDropdownLabel('단체', searchState.range)}
                    items={RANGE_DROPDOWN_ITEMS}
                    currentValue={searchState.range}
                    onChangeValue={(value) => onSearchChange('range', value)}
                    className="min-w-[250px]"
                />

                <ControlDateRangePicker
                    datePickerClassName="w-[200px]"
                    startDate={searchState.dateStart}
                    setStartDate={(value) => onSearchChange('dateStart', value)}
                    endDate={searchState.dateEnd}
                    setEndDate={(value) => onSearchChange('dateEnd', value)}
                />

                <Button onClick={onSubmit} variant="navy" width="w-[90px]" fontWeight="bold">
                    검색
                </Button>
            </SearchInnerContainer>
        </SearchContainer>
    );
};

export default SearchSection;
