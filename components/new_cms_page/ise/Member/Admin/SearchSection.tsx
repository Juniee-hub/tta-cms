import { useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { MEMBER } from '@/lib/data/ise/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

type DropdownItemType = {
    sortCount: string;
    sortType: string;
    sortOption: string;
    adminRole: string;
    state: string;
    type: string;
};

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        sortCount: '10개',
        sortType: '등록일시',
        sortOption: '내림차순',
        adminRole: '역할',
        state: '상태',
        type: '전체',
    });

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">정렬</h3>
                <Dropdown
                    label={dropdownItems.sortCount}
                    width="w-[160px]"
                    items={MEMBER.SORT_COUNT}
                    currentValue={dropdownItems.sortCount}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, sortCount: value })}
                />
                <Dropdown
                    label={dropdownItems.sortType}
                    width="w-[160px]"
                    items={MEMBER.SORT_ADMIN_TYPE}
                    currentValue={dropdownItems.sortType}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, sortType: value })}
                />
                <Dropdown
                    label={dropdownItems.sortOption}
                    width="w-[160px]"
                    items={MEMBER.SORT_OPTION}
                    currentValue={dropdownItems.sortOption}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, sortOption: value })}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                <Dropdown
                    label={dropdownItems.adminRole}
                    width="w-[160px]"
                    items={MEMBER.ADMIN_ROLE}
                    currentValue={dropdownItems.adminRole}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, adminRole: value })}
                />
                <Dropdown
                    label={dropdownItems.state}
                    width="w-[160px]"
                    items={MEMBER.STATE}
                    currentValue={dropdownItems.state}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, state: value })}
                />
                <Dropdown
                    label={dropdownItems.type}
                    width="w-[160px]"
                    items={MEMBER.TYPE}
                    currentValue={dropdownItems.type}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, type: value })}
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
