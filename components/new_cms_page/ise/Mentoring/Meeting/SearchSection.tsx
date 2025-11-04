import { useEffect } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { MENTORING } from '@/lib/data/ise/dropdown';
import { useGetMentoringCondList } from '../hooks';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string | number) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    // 멘토링 검색 조건 목록 조회
    const { data: mentoringCondList } = useGetMentoringCondList();

    // 드롭다운 옵션 매핑
    const sortCountMap: Record<string, number> = {
        '10개': 10,
        '20개': 20,
        '40개': 40,
    };

    const sortTypeMap: Record<string, 'NM' | 'SJ' | 'REG_DD'> = {
        '등록일시': 'REG_DD',
        '제목': 'SJ',
        '작성자': 'NM',
    };

    const sortOptionMap: Record<string, 'ASC' | 'DESC'> = {
        '오름차순': 'ASC',
        '내림차순': 'DESC',
    };

    const searchTypeMap: Record<string, 'MTOR_NM' | 'SJ' | 'NULL'> = {
        '전체': 'NULL',
        '제목': 'SJ',
        '작성자': 'MTOR_NM',
    };

    // 역매핑 (표시용)
    const getCurrentSortCount = () => {
        return Object.keys(sortCountMap).find(key => sortCountMap[key] === searchState.size) || '10개';
    };

    const getCurrentSortType = () => {
        return Object.keys(sortTypeMap).find(key => sortTypeMap[key] === searchState.orderColumn) || '등록일시';
    };

    const getCurrentSortOption = () => {
        return Object.keys(sortOptionMap).find(key => sortOptionMap[key] === searchState.orderDirection) || '내림차순';
    };

    const getCurrentSearchType = () => {
        return Object.keys(searchTypeMap).find(key => searchTypeMap[key] === searchState.searchCond) || '전체';
    };

    const getCurrentMentoringRoom = () => {
        if (!searchState.mtrgRoomSeq) return '선택';
        const room = mentoringCondList?.find(item => item.mtrgRoomSeq.toString() === searchState.mtrgRoomSeq);
        return room ? room.mtrgRoomNm : '선택';
    };

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '선택' ? currentValue : label}`;
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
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
                    items={MENTORING.MEETING.SORT_TYPE}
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
                    label={labelHandler('멘토링', getCurrentMentoringRoom())}
                    width="w-[200px]"
                    items={mentoringCondList?.map(item => item.mtrgRoomNm) || []}
                    currentValue={getCurrentMentoringRoom()}
                    onChangeValue={(value) => {
                        const room = mentoringCondList?.find(item => item.mtrgRoomNm === value);
                        onSearchChange('mtrgRoomSeq', room ? room.mtrgRoomSeq.toString() : '');
                    }}
                />
                <Dropdown
                    label={getCurrentSearchType()}
                    width="w-[200px]"
                    items={MENTORING.MEETING.TYPE}
                    currentValue={getCurrentSearchType()}
                    onChangeValue={(value) => onSearchChange('searchCond', searchTypeMap[value])}
                />
                <Input 
                    name="searchValue" 
                    placeholder="검색어를 입력하세요." 
                    className="flex-[1_0_0]" 
                    value={searchState.searchValue} 
                    onChange={(e) => onSearchChange('searchValue', e.target.value)}
                    onKeyPress={handleKeyPress}
                />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
