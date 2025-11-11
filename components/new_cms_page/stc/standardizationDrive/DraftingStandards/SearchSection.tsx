import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchContainer, SearchInnerContainer } from '@/components/new_cms/stc/container';
import { SearchType } from '.';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
export const DROPDOWN_ITEMS = ['전체', '과제번호', '초안번호', '과제구분', '표준종류', '초안명', '관련 표준화위원회', '주에디터', '처리단계'];

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const onChangeDropdownLabel = (label: string, currentValue: string) => {
        return `${currentValue !== label ? currentValue : label}`;
    };

    return (
        <SearchContainer>
            <SearchInnerContainer>
                <Dropdown
                    label={onChangeDropdownLabel('10', searchState.cate)}
                    items={DROPDOWN_ITEMS}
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
