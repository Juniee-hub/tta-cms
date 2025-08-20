import { useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { SearchType } from '.';
import { INTERNATIONAL_CONFERENCE } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
    onStartDateChange: (value: Date) => void;
    onEndDateChange: (value: Date) => void;
}

type DropdownItemType = {
    committeeType: string;
    specializedCommitteeType: string;
    keyword: string;
};

const SearchSection = ({ searchState, onSearchChange, onSubmit, onStartDateChange, onEndDateChange }: Props) => {
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        committeeType: '전체',
        specializedCommitteeType: '전체',
        keyword: '전체',
    });

    const labelHandler = (key: keyof DropdownItemType, label: string) => {
        if (dropdownItems[key] === '전체') {
            return label;
        }
        return `${dropdownItems[key]}`;
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                <Dropdown
                    label={labelHandler('committeeType', '위원회 구분')}
                    width="w-[250px]"
                    items={INTERNATIONAL_CONFERENCE.COMMITTEE_TYPE}
                    currentValue={dropdownItems.committeeType}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, committeeType: value })}
                />
                <Dropdown
                    label={labelHandler('specializedCommitteeType', '전문위원회')}
                    width="w-[250px]"
                    items={INTERNATIONAL_CONFERENCE.SPECIALIZED_COMMITTEE_TYPE}
                    currentValue={dropdownItems.specializedCommitteeType}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, specializedCommitteeType: value })}
                />
                <div className="mx-5 h-10 w-[1px] bg-[#D9D9D9]" />
                <div className="flex w-[535px] items-center gap-2">
                    <h3 className="text-[15px] font-bold">회의기간</h3>
                    <InputCalendar name="startDate" width="flex-[1_0_0]" onChange={(value) => onStartDateChange(value)} />
                    ~
                    <InputCalendar name="endDate" width="flex-[1_0_0]" onChange={(value) => onEndDateChange(value)} />
                </div>
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <Dropdown
                    label={labelHandler('keyword', '전체')}
                    width="w-[250px]"
                    items={INTERNATIONAL_CONFERENCE.KEYWORD}
                    currentValue={dropdownItems.keyword}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, keyword: value })}
                />
                <Input name="searchValue" placeholder="검색어를 입력하세요." className="flex-[1_0_0]" value={searchState.searchValue} onChange={(e) => onSearchChange('searchValue', e.target.value)} />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
