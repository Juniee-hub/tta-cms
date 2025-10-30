import { SearchContainer, SearchInnerContainer } from '@/components/new_cms/stc/container';
import { SearchType } from '.';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    return (
        <SearchContainer>
            <SearchInnerContainer>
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
