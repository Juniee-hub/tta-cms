'use client';

import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import ChartSection from './ChartSection';
import BottomSection from './BottomSection';

export interface SearchType {
    type: 'day' | 'week' | 'month';
    startDate: string;
    endDate: string;
    tech: string;
}

const ForumNewsStatistical = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        type: 'day',
        startDate: '',
        endDate: '',
        tech: '전체',
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    //TODO: 검색 기능 추가
    const onSubmit = () => {
        //console.log(searchState);
    };

    return (
        <>
            <Title>기술분야별 포럼소식 조회수 통계</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <ChartSection />
            <BottomSection />
        </>
    );
};

export default ForumNewsStatistical;
