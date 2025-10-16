import { SearchContainer, SearchInnerContainer } from '@/components/new_cms/stc/container';
import { SearchType } from '.';
import Button from '@/components/ui/new-cms/Button';
import { cn } from '@/lib/utils';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';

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
                <div className={cn('flex items-center justify-center gap-[10px]')}>
                    <FormInputCalendar name="dateStart" defaultValue={searchState.dateStart?.toString()} onChange={(value) => onSearchChange('dateStart', value)} width="w-[200px]" />
                    <span className="text-[15px] font-medium leading-[10%] text-[#1e2124]">~</span>
                    <FormInputCalendar name="dateEnd" defaultValue={searchState.dateEnd?.toString()} onChange={(value) => onSearchChange('dateEnd', value)} width="w-[200px]" />
                </div>

                <Button onClick={onSubmit} variant="navy" width="w-[90px]" fontWeight="bold">
                    검색
                </Button>
            </SearchInnerContainer>
        </SearchContainer>
    );
};

export default SearchSection;
