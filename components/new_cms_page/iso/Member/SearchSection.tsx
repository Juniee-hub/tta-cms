import { useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { MEMBER } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

type DropdownItemType = {
    state: string;
    member_type: string;
    specialized_committee_type: string;
    affiliated_committee_type: string;
    keyword: string;
};

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        state: '전체',
        member_type: '전체',
        specialized_committee_type: '전체',
        affiliated_committee_type: '전체',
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
                <Dropdown label="상태" width="w-[160px]" items={MEMBER.STATE} currentValue={dropdownItems.state} onChangeValue={(value) => setDropdownItems({ ...dropdownItems, state: value })} />
                <Dropdown
                    label={labelHandler('member_type', '구분(회원)')}
                    width="w-[160px]"
                    items={MEMBER.MEMBER_TYPE}
                    currentValue={dropdownItems.member_type}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, member_type: value })}
                />
                <Dropdown
                    label={labelHandler('specialized_committee_type', '전문위원회')}
                    width="w-[160px]"
                    items={MEMBER.SPECIALIZED_COMMITTEE_TYPE}
                    currentValue={dropdownItems.specialized_committee_type}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, specialized_committee_type: value })}
                />
                <Dropdown
                    label={labelHandler('affiliated_committee_type', '구분(소속)')}
                    width="w-[160px]"
                    items={MEMBER.AFFILIATED_COMMITTEE_TYPE}
                    currentValue={dropdownItems.affiliated_committee_type}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, affiliated_committee_type: value })}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                <Dropdown
                    label={labelHandler('keyword', '전체')}
                    width="w-[160px]"
                    items={MEMBER.KEYWORD}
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