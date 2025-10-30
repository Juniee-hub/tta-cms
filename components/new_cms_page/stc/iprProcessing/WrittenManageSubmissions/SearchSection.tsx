import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchContainer, SearchInnerContainer } from '@/components/new_cms/stc/container';
import { SearchType } from '.';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';

const IS_SUBMISSION_DROPDOWN_ITEMS = ['전체', '미제출', '제출'];
const DROPDOWN_ITEMS = ['전체', '관련 번호', '관련 표준명', '지식재산권자', '건 수', '제출일'];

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
                    label={onChangeDropdownLabel('전체', searchState.isSubmission)}
                    items={IS_SUBMISSION_DROPDOWN_ITEMS}
                    currentValue={searchState.isSubmission}
                    onChangeValue={(value) => onSearchChange('isSubmission', value)}
                    className="min-w-[250px]"
                />
                <Dropdown
                    label={onChangeDropdownLabel('전체', searchState.cate)}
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
