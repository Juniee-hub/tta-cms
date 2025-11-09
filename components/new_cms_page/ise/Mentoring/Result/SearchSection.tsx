import type { KeyboardEvent } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { MENTORING } from '@/lib/data/ise/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string | number) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    // 드롭다운 옵션 매핑
    const sortCountMap: Record<string, number> = {
        '10개': 10,
        '20개': 20,
        '40개': 40,
    };

    const sortTypeMap: Record<string, 'NM' | 'MTRG_ACT_BDWN' | 'REG_DD'> = {
        '전문가 이름': 'NM',
        '멘토링 활동 내역': 'MTRG_ACT_BDWN',
    };

    const sortOptionMap: Record<string, 'ASC' | 'DESC'> = {
        '오름차순': 'ASC',
        '내림차순': 'DESC',
    };

    const searchTypeMap: Record<string, 'NM' | 'MTRG_ACT_BDWN' | 'ALL'> = {
        '전체': 'ALL',
        '전문가 이름': 'NM',
        '멘토링 활동 내역': 'MTRG_ACT_BDWN',
    };

    // 역매핑 (표시용)
    const getCurrentSortCount = () => {
        return Object.keys(sortCountMap).find(key => sortCountMap[key] === searchState.size) || '10개';
    };

    const getCurrentSortType = () => {
        return Object.keys(sortTypeMap).find(key => sortTypeMap[key] === searchState.orderColumn) || '전문가 이름';
    };

    const getCurrentSortOption = () => {
        return Object.keys(sortOptionMap).find(key => sortOptionMap[key] === searchState.orderDirection) || '내림차순';
    };

    const getCurrentSearchType = () => {
        return Object.keys(searchTypeMap).find(key => searchTypeMap[key] === searchState.searchType) || '전체';
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            onSubmit();
        }
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">정렬</h3>
                <Dropdown
                    label={getCurrentSortCount()}
                    width="w-[160px]"
                    items={MENTORING.SORT_COUNT}
                    currentValue={getCurrentSortCount()}
                    onChangeValue={(value) => onSearchChange('size', sortCountMap[value])}
                />
                <Dropdown
                    label={getCurrentSortType()}
                    width="w-[160px]"
                    items={MENTORING.RESULT.SORT_TYPE}
                    currentValue={getCurrentSortType()}
                    onChangeValue={(value) => onSearchChange('orderColumn', sortTypeMap[value])}
                />
                <Dropdown
                    label={getCurrentSortOption()}
                    width="w-[160px]"
                    items={MENTORING.SORT_OPTION}
                    currentValue={getCurrentSortOption()}
                    onChangeValue={(value) => onSearchChange('orderDirection', sortOptionMap[value])}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                <Dropdown
                    label={getCurrentSearchType()}
                    width="w-[160px]"
                    items={MENTORING.RESULT.TYPE}
                    currentValue={getCurrentSearchType()}
                    onChangeValue={(value) => onSearchChange('searchType', searchTypeMap[value])}
                />
                <Input 
                    name="searchValue" 
                    placeholder="검색어를 입력하세요." 
                    className="flex-[1_0_0]" 
                    value={searchState.searchValue} 
                    onChange={(e) => onSearchChange('searchValue', e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
