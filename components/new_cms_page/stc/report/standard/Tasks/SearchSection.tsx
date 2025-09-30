import { SearchContainer, SearchInnerContainer } from '@/components/new_cms/stc/container';
import { SearchType } from '.';
import Button from '@/components/ui/new-cms/Button';
import { ControlDateRangePicker } from '@/components/new_cms/stc/input';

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
