'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { THREE_GPP } from '@/constants/routes';

export interface SearchType {
    category: string;
    distinction: string;
    searchValue: string;
}

const MainContent = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        category: '전체',
        distinction: '전체',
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

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${THREE_GPP.CONTENTS.MAIN_CONTENT}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>컨텐츠 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onStartDateChange={setStartDate} onEndDateChange={setEndDate} onSubmit={onSubmit} />
            <TableSection totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default MainContent;
