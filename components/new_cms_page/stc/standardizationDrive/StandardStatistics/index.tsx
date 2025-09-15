'use client';
import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    statisticDateRangeStart?: Date;
    statisticDateRangeEnd?: Date;
    proposalDraftRange: string;
    proposalDraftAllowOverlap: string;
    statisticDateRange: string;
    statisticSort: string;
    statisticDateRangeSort: string;
    onlyStatisticRange?: boolean;
    revised?: string;
}

const TITLE = `표준통계`;

const StandardStatistics = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        statisticDateRangeStart: undefined,
        statisticDateRangeEnd: undefined,
        proposalDraftRange: '외부',
        proposalDraftAllowOverlap: '중복제외',
        statisticDateRange: '정보통신단체표준',
        statisticSort: '표준다운로드현황',
        statisticDateRangeSort: '분류체계별',
        onlyStatisticRange: false,
        revised: '전체',
    });

    const handleSearchChange = (key: keyof SearchType, value: any) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection searchState={searchState} />
        </>
    );
};

export default StandardStatistics;
