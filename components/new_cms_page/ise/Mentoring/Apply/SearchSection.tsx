import { useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { MENTORING } from '@/lib/data/ise/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

type DropdownItemType = {
    sortCount: string;
    sortType: string;
    sortOption: string;
    fieldType: string;
    targetStandardizationOrg: string;
    mentoringType: string;
};

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        sortCount: '10개',
        sortType: '등록일시',
        sortOption: '내림차순',
        fieldType: '선택',
        targetStandardizationOrg: '선택',
        mentoringType: '선택',
    });

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '선택' ? currentValue : label}`;
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">정렬</h3>
                <Dropdown
                    label={dropdownItems.sortCount}
                    width="w-[160px]"
                    items={MENTORING.SORT_COUNT}
                    currentValue={dropdownItems.sortCount}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, sortCount: value })}
                />
                <Dropdown
                    label={dropdownItems.sortType}
                    width="w-[160px]"
                    items={MENTORING.APPLY.SORT_TYPE}
                    currentValue={dropdownItems.sortType}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, sortType: value })}
                />
                <Dropdown
                    label={dropdownItems.sortOption}
                    width="w-[160px]"
                    items={MENTORING.SORT_OPTION}
                    currentValue={dropdownItems.sortOption}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, sortOption: value })}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                <Dropdown
                    label={labelHandler('지원분야', dropdownItems.fieldType)}
                    width="w-[200px]"
                    items={MENTORING.APPLY.FIELD_TYPE}
                    currentValue={dropdownItems.fieldType}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, fieldType: value })}
                />
                <Dropdown
                    label={labelHandler('목표 표준화 기구', dropdownItems.targetStandardizationOrg)}
                    width="w-[200px]"
                    items={MENTORING.APPLY.TARGET_STANDARDIZATION_ORG}
                    currentValue={dropdownItems.targetStandardizationOrg}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, targetStandardizationOrg: value })}
                />
                <Dropdown
                    label={labelHandler('멘토링 구분', dropdownItems.mentoringType)}
                    width="w-[200px]"
                    items={MENTORING.APPLY.MENTORING_TYPE}
                    currentValue={dropdownItems.mentoringType}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, mentoringType: value })}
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
