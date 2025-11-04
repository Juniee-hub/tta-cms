import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType, DropdownStateType } from '.';

interface Props {
    searchState: SearchType;
    dropdownState: DropdownStateType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onDropdownChange: (key: keyof DropdownStateType, value: string) => void;
    onSubmit: () => void;
}

const SORT_COUNT_OPTIONS = ['10', '20', '30', '50', '100'];
const SORT_FIELD_OPTIONS = [
    { label: '수요조사명', value: 'DMD_RESH_NM' },
    { label: '등록일', value: 'REG_DD' },
];
const SORT_DIRECTION_OPTIONS = [
    { label: '오름차순', value: 'ASC' },
    { label: '내림차순', value: 'DESC' },
];
const SEARCH_TYPE_OPTIONS = [
    { label: '수요조사명', value: 'dmdReshNm' },
    { label: '회의명', value: 'metgNm' },
    { label: '회의장소', value: 'metgPlac' },
    { label: '성명', value: 'nm' },
];

const SearchSection = ({ searchState, dropdownState, onSearchChange, onDropdownChange, onSubmit }: Props) => {
    const currentSearchTypeLabel = SEARCH_TYPE_OPTIONS.find(opt => opt.value === dropdownState.searchType)?.label || '수요조사명';
    const currentSortFieldLabel = SORT_FIELD_OPTIONS.find(opt => opt.value === dropdownState.sortField)?.label || '등록일';
    const currentSortDirectionLabel = SORT_DIRECTION_OPTIONS.find(opt => opt.value === dropdownState.sortDirection)?.label || '내림차순';

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">정렬</h3>
                <Dropdown
                    label={`${dropdownState.sortCount}개`}
                    width="w-[160px]"
                    items={SORT_COUNT_OPTIONS.map(count => `${count}개`)}
                    currentValue={`${dropdownState.sortCount}개`}
                    onChangeValue={(value) => onDropdownChange('sortCount', value.replace('개', ''))}
                />
                <Dropdown
                    label={currentSortFieldLabel}
                    width="w-[160px]"
                    items={SORT_FIELD_OPTIONS.map(opt => opt.label)}
                    currentValue={currentSortFieldLabel}
                    onChangeValue={(label) => {
                        const option = SORT_FIELD_OPTIONS.find(opt => opt.label === label);
                        if (option) onDropdownChange('sortField', option.value);
                    }}
                />
                <Dropdown
                    label={currentSortDirectionLabel}
                    width="w-[160px]"
                    items={SORT_DIRECTION_OPTIONS.map(opt => opt.label)}
                    currentValue={currentSortDirectionLabel}
                    onChangeValue={(label) => {
                        const option = SORT_DIRECTION_OPTIONS.find(opt => opt.label === label);
                        if (option) onDropdownChange('sortDirection', option.value as 'ASC' | 'DESC');
                    }}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                <Dropdown
                    label={currentSearchTypeLabel}
                    width="w-[160px]"
                    items={SEARCH_TYPE_OPTIONS.map(opt => opt.label)}
                    currentValue={currentSearchTypeLabel}
                    onChangeValue={(label) => {
                        const option = SEARCH_TYPE_OPTIONS.find(opt => opt.label === label);
                        if (option) onDropdownChange('searchType', option.value as keyof SearchType);
                    }}
                />
                <Input 
                    name="searchValue" 
                    placeholder="검색어를 입력하세요." 
                    className="flex-[1_0_0]" 
                    value={searchState[dropdownState.searchType]} 
                    onChange={(e) => onSearchChange(dropdownState.searchType, e.target.value)} 
                />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
