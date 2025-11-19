import { useEffect, useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { MEMBER } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSubmit: (searchState: SearchType) => void;
}

type DropdownState = {
    state: string;
    committeeType: string;
    specializedCommitteeType: string;
    memberType: string;
    keyword: string;
};

const DEFAULT_OPTION = '전체';
const STATE_LABEL_TO_VALUE: Record<string, string> = {
    [DEFAULT_OPTION]: '',
    '정상(사용)': 'Y',
    '탈퇴': 'N',
    '휴면': 'D',
};
const STATE_VALUE_TO_LABEL = Object.entries(STATE_LABEL_TO_VALUE).reduce<Record<string, string>>((acc, [label, value]) => {
    acc[value] = label;
    return acc;
}, {});

const KEYWORD_LABEL_TO_VALUE: Record<string, string> = {
    [DEFAULT_OPTION]: '0',
    이름: '1',
    소속: '2',
    직위: '3',
    아이디: '4',
};
const KEYWORD_VALUE_TO_LABEL = Object.entries(KEYWORD_LABEL_TO_VALUE).reduce<Record<string, string>>((acc, [label, value]) => {
    acc[value] = label;
    return acc;
}, {});

const STATE_ITEMS = Object.keys(STATE_LABEL_TO_VALUE);
const KEYWORD_ITEMS = Array.from(new Set([...MEMBER.KEYWORD, '아이디']));

const toOptionLabel = (value: string | undefined, valueToLabel: Record<string, string>) => {
    if (!value) {
        return DEFAULT_OPTION;
    }
    return valueToLabel[value] ?? value;
};

const withDefault = (value: string) => (value === DEFAULT_OPTION ? '' : value);

const SearchSection = ({ searchState, onSubmit }: Props) => {
    const [dropdownState, setDropdownState] = useState<DropdownState>({
        state: toOptionLabel(searchState.searchValue2, STATE_VALUE_TO_LABEL),
        committeeType: searchState.searchValue3 || DEFAULT_OPTION,
        specializedCommitteeType: searchState.searchValue4 || DEFAULT_OPTION,
        memberType: searchState.searchValue5 || DEFAULT_OPTION,
        keyword: toOptionLabel(searchState.searchValue1, KEYWORD_VALUE_TO_LABEL),
    });
    const [keyword, setKeyword] = useState(searchState.searchKeyword ?? '');

    useEffect(() => {
        setDropdownState({
            state: toOptionLabel(searchState.searchValue2, STATE_VALUE_TO_LABEL),
            committeeType: searchState.searchValue3 || DEFAULT_OPTION,
            specializedCommitteeType: searchState.searchValue4 || DEFAULT_OPTION,
            memberType: searchState.searchValue5 || DEFAULT_OPTION,
            keyword: toOptionLabel(searchState.searchValue1, KEYWORD_VALUE_TO_LABEL),
        });
        setKeyword(searchState.searchKeyword ?? '');
    }, [searchState]);

    const handleSubmit = () => {
        onSubmit({
            searchValue1: KEYWORD_LABEL_TO_VALUE[dropdownState.keyword] ?? '0',
            searchKeyword: keyword,
            searchValue2: STATE_LABEL_TO_VALUE[dropdownState.state] ?? '',
            searchValue3: withDefault(dropdownState.committeeType),
            searchValue4: withDefault(dropdownState.specializedCommitteeType),
            searchValue5: withDefault(dropdownState.memberType),
        });
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                
                <Dropdown 
                    label="상태" 
                    width="w-[160px]" 
                    items={STATE_ITEMS} 
                    currentValue={dropdownState.state}
                    onChangeValue={(value) => setDropdownState((prev) => ({
                        ...prev,
                        state: value,
                    }))} 
                />
                
                <Dropdown
                    label="위원회 구분"
                    width="w-[160px]"
                    items={MEMBER.AFFILIATED_COMMITTEE_TYPE}
                    currentValue={dropdownState.committeeType}
                    onChangeValue={(value) => setDropdownState((prev) => ({
                        ...prev,
                        committeeType: value,
                    }))}
                />
                
                <Dropdown
                    label="전문위원회"
                    width="w-[160px]"
                    items={MEMBER.SPECIALIZED_COMMITTEE_TYPE}
                    currentValue={dropdownState.specializedCommitteeType}
                    onChangeValue={(value) => setDropdownState((prev) => ({
                        ...prev,
                        specializedCommitteeType: value,
                    }))}
                />
                
                <Dropdown
                    label="회원구분"
                    width="w-[160px]"
                    items={MEMBER.MEMBER_TYPE}
                    currentValue={dropdownState.memberType}
                    onChangeValue={(value) => setDropdownState((prev) => ({
                        ...prev,
                        memberType: value,
                    }))}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                
                <Dropdown
                    label="검색 구분"
                    width="w-[160px]"
                    items={KEYWORD_ITEMS}
                    currentValue={dropdownState.keyword}
                    onChangeValue={(value) => setDropdownState((prev) => ({
                        ...prev,
                        keyword: value,
                    }))}
                />
                
                <Input 
                    name="searchKeyword" 
                    placeholder="검색어를 입력하세요." 
                    className="flex-[1_0_0]" 
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSubmit();
                        }
                    }}
                />
                
                <Button 
                    width="w-[86px]" 
                    variant="navy" 
                    fontWeight="bold" 
                    onClick={handleSubmit}
                >
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;