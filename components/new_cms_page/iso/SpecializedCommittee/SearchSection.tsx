import { useEffect, useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { SPECIALIZED_COMMITTEE } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSubmit: (searchState: SearchType) => void;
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

const API_TO_STATE = Object.entries(STATE_TO_API).reduce<Record<string, string>>((acc, [label, code]) => {
    acc[code] = label;
    return acc;
}, { '': '전체' });

const API_TO_KEYWORD = Object.entries(KEYWORD_TO_API).reduce<Record<string, string>>((acc, [label, code]) => {
    acc[code] = label;
    return acc;
}, { '0': '전체' });

const SearchSection = ({ searchState, onSubmit }: Props) => {
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>(() => ({
        state: API_TO_STATE[searchState.searchValue2] || '전체',
        keyword: API_TO_KEYWORD[searchState.searchValue1] || '전체',
    }));

    const [localSearchState, setLocalSearchState] = useState<SearchType>(searchState);

    useEffect(() => {
        setDropdownItems({
            state: API_TO_STATE[searchState.searchValue2] || '전체',
            keyword: API_TO_KEYWORD[searchState.searchValue1] || '전체',
        });
        setLocalSearchState(searchState);
    }, [searchState]);

    const labelHandler = (key: keyof DropdownItemType, label: string) => {
        return dropdownItems[key] === '전체' ? label : `${dropdownItems[key]}`;
    };

    const handleSubmit = () => {
        onSubmit(localSearchState);
    };

    const handleStateChange = (value: string) => {
        const apiValue = STATE_TO_API[value] || '';
        setDropdownItems((prev) => ({ ...prev, state: value }));
        setLocalSearchState((prev) => ({
            ...prev,
            searchValue2: apiValue,
        }));
    };

    const handleKeywordChange = (value: string) => {
        const apiValue = KEYWORD_TO_API[value] || '0';
        setDropdownItems((prev) => ({ ...prev, keyword: value }));
        setLocalSearchState((prev) => ({
            ...prev,
            searchValue1: apiValue,
        }));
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
                    onChangeValue={handleStateChange}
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
                    onChangeValue={handleKeywordChange}
                />
                <Input 
                    name="searchKeyword" 
                    placeholder="검색어를 입력하세요." 
                    className="flex-[1_0_0]" 
                    value={localSearchState.searchKeyword} 
                    onChange={(e) => setLocalSearchState((prev) => ({
                        ...prev,
                        searchKeyword: e.target.value,
                    }))} 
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
