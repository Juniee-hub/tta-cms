import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchContainer, SearchInnerContainer } from '@/components/new_cms/stc/container';
import { SearchType } from '.';
import Button from '@/components/ui/new-cms/Button';
const CLASSIFICATION_DROPDOWN_ITEMS = ['정회원사', '협력회원사', '준회원사', '특별위원', '기타'];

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
        <SearchContainer className="mb-[24px]">
            <SearchInnerContainer>
                <Dropdown
                    label={onChangeDropdownLabel('선택', searchState.classification)}
                    items={CLASSIFICATION_DROPDOWN_ITEMS}
                    currentValue={searchState.classification}
                    onChangeValue={(value) => onSearchChange('classification', value)}
                    className="min-w-[250px]"
                />
                <Button onClick={onSubmit} variant="navy" width="w-[90px]" fontWeight="bold">
                    검색
                </Button>
            </SearchInnerContainer>
        </SearchContainer>
    );
};

export default SearchSection;
