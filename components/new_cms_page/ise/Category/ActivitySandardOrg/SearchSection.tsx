import { useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { CATEGORY } from '@/lib/data/ise/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
    onStartDateChange: (value: Date) => void;
    onEndDateChange: (value: Date) => void;
}

type DropdownItemType = {
    sortCount: string;
    sortOption: string;
    type: string;
};

const SearchSection = ({ searchState, onSearchChange, onSubmit, onStartDateChange, onEndDateChange }: Props) => {
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        sortCount: '10개',
        sortOption: '내림차순',
        type: '전체',
    });

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">정렬</h3>
                <Dropdown
                    label={dropdownItems.sortCount}
                    width="w-[160px]"
                    items={CATEGORY.SORT_COUNT}
                    currentValue={dropdownItems.sortCount}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, sortCount: value })}
                />
                <Dropdown
                    label={dropdownItems.sortOption}
                    width="w-[160px]"
                    items={CATEGORY.SORT_OPTION}
                    currentValue={dropdownItems.sortOption}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, sortOption: value })}
                />
                <div className="mx-5 h-10 w-[1px] bg-[#D9D9D9]" />
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">등록일</h3>
                <div className="flex items-center gap-[10px]">
                    <InputCalendar name="startDate" width="w-[200px]" onChange={(value) => onStartDateChange(value)} />
                    ~
                    <InputCalendar name="endDate" width="w-[200px]" onChange={(value) => onEndDateChange(value)} />
                </div>
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                <Input name="searchValue" placeholder="검색어를 입력하세요." className="flex-[1_0_0]" value={searchState.searchValue} onChange={(e) => onSearchChange('searchValue', e.target.value)} />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
