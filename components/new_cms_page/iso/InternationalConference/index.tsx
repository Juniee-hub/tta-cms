'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import TabSection from './TabSection';
import { ISO } from '@/constants/routes';

export interface SearchType {
    searchValue: string;
}

export type TapType = '리스트' | '캘린더';

const InternationalConference = () => {
    const [currentTap, setCurrentTap] = useState<TapType>('리스트');
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.SPECIALIZED_COMMITTEE}?page=${pageNumber}`);
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    return (
        <>
            <Title>전체 국제회의</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} onStartDateChange={setStartDate} onEndDateChange={setEndDate} />
            <TableSection totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default InternationalConference;
