import { useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { DOMESTIC_CONFERENCE } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSubmit: (searchState: SearchType) => void;
}

type DropdownItemType = {
    committeeType: string;
    specializedCommitteeType: string;
    keyword: string;
};

const SearchSection = ({ searchState, onSubmit }: Props) => {
    const [localSearchState, setLocalSearchState] = useState<SearchType>(searchState);
    
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        committeeType: searchState.searchValue2 || '전체',
        specializedCommitteeType: searchState.searchValue3 || '전체',
        keyword: searchState.searchValue1 || '전체',
    });

    const labelHandler = (key: keyof DropdownItemType, label: string) => {
        if (dropdownItems[key] === '전체') {
            return label;
        }
        return `${dropdownItems[key]}`;
    };

    const handleSubmit = () => {
        onSubmit({
            ...localSearchState,
            searchValue1: dropdownItems.keyword,
            searchValue2: dropdownItems.committeeType === '전체' ? '' : dropdownItems.committeeType,
            searchValue3: dropdownItems.specializedCommitteeType === '전체' ? '' : dropdownItems.specializedCommitteeType,
        });
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                <Dropdown
                    label={labelHandler('committeeType', '위원회 구분')}
                    width="w-[250px]"
                    items={DOMESTIC_CONFERENCE.COMMITTEE_TYPE}
                    currentValue={dropdownItems.committeeType}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, committeeType: value })}
                />
                <Dropdown
                    label={labelHandler('specializedCommitteeType', '전문위원회')}
                    width="w-[250px]"
                    items={DOMESTIC_CONFERENCE.SPECIALIZED_COMMITTEE_TYPE}
                    currentValue={dropdownItems.specializedCommitteeType}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, specializedCommitteeType: value })}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <Dropdown
                    label={labelHandler('keyword', '전체')}
                    width="w-[250px]"
                    items={DOMESTIC_CONFERENCE.KEYWORD}
                    currentValue={dropdownItems.keyword}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, keyword: value })}
                />
                <Input 
                    name="searchValue" 
                    placeholder="검색어를 입력하세요." 
                    className="flex-[1_0_0]" 
                    value={localSearchState.searchValue} 
                    onChange={(e) => setLocalSearchState({ ...localSearchState, searchValue: e.target.value })} 
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSubmit();
                        }
                    }}
                />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={handleSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
