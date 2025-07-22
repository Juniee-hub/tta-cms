'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import DetailSearchSection from './DetailSearchSection';
import ActionSection from './ActionSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import Button from '@/components/ui/new-cms/Button';
import { TDC } from '@/constants/routes';
import { ChevronDownIcon } from '@radix-ui/react-icons';
import TermComparisonModalContent from './TermComparisonModalContent';
import TermHistoryModalContent from './TermHistoryModalContent';

export interface SearchType {
    match: string;
    sort: string;
    state: string;
    mainCategory: string;
    subCategory: string;
    count: string;
    committee: string;
    imageOption: string;
    searchValue: string;
}

const TermList = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        match: '선택',
        sort: '선택',
        state: '전체',
        mainCategory: '선택',
        subCategory: '전체',
        count: '전체',
        committee: '전체',
        imageOption: '전체',
        searchValue: '',
    });
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [isDetailSearchOpen, setIsDetailSearchOpen] = useState(false);
    const [isComparisonModal, setIsComparisonModal] = useState(false);
    const [isHistoryModal, setIsHistoryModal] = useState(false);

    const handleDetailSearchClick = () => {
        setIsDetailSearchOpen((prev) => !prev); // 상태 토글
    };

    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${TDC.TERM.LIST}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>용어 목록</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onStartDateChange={setStartDate} onEndDateChange={setEndDate} onSubmit={onSubmit} />
            <Button width="w-[100px]" fontWeight="bold" onClick={handleDetailSearchClick} className="justify-start border-none">
                상세검색
                <ChevronDownIcon className={`${isDetailSearchOpen ? 'rotate-180' : ''} ml-2 size-5 text-black transition-transform duration-150`} />
            </Button>
            {isDetailSearchOpen && <DetailSearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />}
            <ActionSection selectedRows={selectedRows} setIsComparisonModalOpen={setIsComparisonModal} setIsHistoryModalOpen={setIsHistoryModal} />
            <TableSection totalCount={10} selectedRows={selectedRows} setSelectedRows={setSelectedRows} handleRowSelect={handleRowSelect} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
            <TermComparisonModalContent isOpen={isComparisonModal} onClose={() => setIsComparisonModal(false)} />
            <TermHistoryModalContent isOpen={isHistoryModal} onClose={() => setIsHistoryModal(false)} />
        </>
    );
};

export default TermList;
