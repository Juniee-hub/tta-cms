import { useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { MEMBER } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSubmit: (searchState: SearchType) => void;
}

// 드롭다운 값을 API 파라미터로 매핑
const STATE_MAP: Record<string, string> = {
    '전체': '',
    '정상(사용)': 'Y',
    '탈퇴': 'N',
    '휴면': 'D',
};

const SEARCH_TYPE_MAP: Record<string, string> = {
    '전체': '0',
    '이름': '1',
    '소속': '2',
    '직위': '3',
    '아이디': '4',
};

// 위원회 구분, 전문위원회, 회원구분도 실제 데이터에 맞게 매핑 필요

const SearchSection = ({ searchState, onSubmit }: Props) => {
    const [localSearchState, setLocalSearchState] = useState<SearchType>(searchState);

    const handleSubmit = () => {
        onSubmit(localSearchState);
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                
                <Dropdown 
                    label="상태" 
                    width="w-[160px]" 
                    items={MEMBER.STATE} 
                    currentValue={localSearchState.searchValue2}
                    onChangeValue={(value) => setLocalSearchState({
                        ...localSearchState, 
                        searchValue2: STATE_MAP[value] || ''
                    })} 
                />
                
                <Dropdown
                    label="위원회 구분"
                    width="w-[160px]"
                    items={MEMBER.AFFILIATED_COMMITTEE_TYPE}
                    currentValue={localSearchState.searchValue3}
                    onChangeValue={(value) => setLocalSearchState({
                        ...localSearchState, 
                        searchValue3: value
                    })}
                />
                
                <Dropdown
                    label="전문위원회"
                    width="w-[160px]"
                    items={MEMBER.SPECIALIZED_COMMITTEE_TYPE}
                    currentValue={localSearchState.searchValue4}
                    onChangeValue={(value) => setLocalSearchState({
                        ...localSearchState, 
                        searchValue4: value
                    })}
                />
                
                <Dropdown
                    label="회원구분"
                    width="w-[160px]"
                    items={MEMBER.MEMBER_TYPE}
                    currentValue={localSearchState.searchValue5}
                    onChangeValue={(value) => setLocalSearchState({
                        ...localSearchState, 
                        searchValue5: value
                    })}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                
                <Dropdown
                    label="전체"
                    width="w-[160px]"
                    items={MEMBER.KEYWORD}
                    currentValue={localSearchState.searchValue1}
                    onChangeValue={(value) => setLocalSearchState({
                        ...localSearchState, 
                        searchValue1: SEARCH_TYPE_MAP[value] || '0'
                    })}
                />
                
                <Input 
                    name="searchKeyword" 
                    placeholder="검색어를 입력하세요." 
                    className="flex-[1_0_0]" 
                    value={localSearchState.searchKeyword}
                    onChange={(e) => setLocalSearchState({
                        ...localSearchState, 
                        searchKeyword: e.target.value
                    })}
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