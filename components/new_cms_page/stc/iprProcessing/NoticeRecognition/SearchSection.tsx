import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchContainer, SearchInnerContainer } from '@/components/new_cms/stc/container';
import { SearchType } from '.';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';

export const DROPDOWN_ITEMS = [{
    label: '전체', value: undefined
}, {
    label: '관련 번호', value: 'std_no'
}, {
    label: '관련 표준명', value: 'std_name'
}, {
    label: '지식재산권자', value: 'cap_name '
}, {
    label: '건 수', value: 'count'
}, {
    label: '제출일', value: 'submit_date'
}];

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const onChangeDropdownLabel = (label: string, currentValue: string) => {
        if (currentValue === undefined) {
            return currentValue;
        }

        const item = DROPDOWN_ITEMS.find((item) => item.label === currentValue);
        return item?.label ?? label;
    };


    return (
        <SearchContainer>
            <SearchInnerContainer>
                <Dropdown
                    label={onChangeDropdownLabel('선택', searchState.cate)}
                    items={DROPDOWN_ITEMS.map((item) => item.label)}
                    currentValue={searchState.cate}
                    onChangeValue={(value) => onSearchChange('cate', value)}
                    className="min-w-[250px]"
                />
                <Input
                    name="searchValue"
                    placeholder="검색어를 입력해주세요."
                    value={searchState.searchValue}
                    onChange={(e) => onSearchChange('searchValue', e.currentTarget.value)}
                    className="w-[500px] max-w-[500px]"
                />

                <Button onClick={onSubmit} variant="navy" width="w-[90px]" fontWeight="bold">
                    검색
                </Button>
            </SearchInnerContainer>
        </SearchContainer>
    );
};

export default SearchSection;
