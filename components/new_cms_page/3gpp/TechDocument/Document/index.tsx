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
    workingGroup: string;
    classification: string;
    searchValue: string;
}

const TechDocument = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        category: '전체',
        workingGroup: '전체',
        classification: '전체',
        searchValue: '',
    });
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        //console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${THREE_GPP.TECH_DOCUMENT.DOCUMENT}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>3GPP 기술문서</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} onStartDateChange={setStartDate} onEndDateChange={setEndDate} />
            <TableSection totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default TechDocument;
