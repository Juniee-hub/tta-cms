import { useState, useEffect } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { SPECIALIZED_COMMITTEE } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

type DropdownItemType = {
    state: string;
    keyword: string;
};

// 드롭다운 값을 API 값으로 변환
const STATE_TO_API: Record<string, string> = {
    '전체': '',
    '운영': 'A',
    '정지': 'B',
    '폐지': 'C',
};

const KEYWORD_TO_API: Record<string, string> = {
    '전체': '0',
    'SC약어': '1',
    'WG약어': '2',
    '간사국': '3',
    '대표전문위원': '4',
};

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        state: '전체',
        keyword: '전체',
    });

    // 드롭다운 변경 시 searchState 업데이트
    useEffect(() => {
        onSearchChange('searchValue2', STATE_TO_API[dropdownItems.state] || '');
    }, [dropdownItems.state]);

    useEffect(() => {
        onSearchChange('searchValue1', KEYWORD_TO_API[dropdownItems.keyword] || '0');
    }, [dropdownItems.keyword]);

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
                    label="상태"
                    width="w-[160px]"
                    items={SPECIALIZED_COMMITTEE.STATE}
                    currentValue={dropdownItems.state}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, state: value })}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                <Dropdown
                    label={labelHandler('keyword', '전체')}
                    width="w-[160px]"
                    items={SPECIALIZED_COMMITTEE.KEYWORD}
                    currentValue={dropdownItems.keyword}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, keyword: value })}
                />
                <Input name="searchValue" placeholder="검색어를 입력하세요." className="flex-[1_0_0]" value={searchState.searchKeyword} onChange={(e) => onSearchChange('searchKeyword', e.target.value)} />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
