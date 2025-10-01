'use client';

import Title from '@/components/ui/new-cms/Title';
import dayjs from 'dayjs';
import { useState } from 'react';
import BottomSection from './BottomSection';
import ChartSection from './ChartSection';
import SearchSection from './SearchSection';

export interface SearchType {
    type: 'day' | 'week' | 'month';
    startDate: string;
    endDate: string;
    tech: string;
}

const ForumNewsStatistical = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        type: 'day',
        startDate: dayjs().format('YYYY-MM-DD'),
        endDate: '',
        tech: '전체',
    });

    // onSubmit 시에만 증가시키는 키(재마운트 트리거)
    const [submitKey, setSubmitKey] = useState(0);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // ✅ onSubmit 시에만 ChartSection을 리렌더(재마운트)시키기
    const onSubmit = () => {
        console.log(searchState);
        setSubmitKey((k) => k + 1);
    };

    return (
        <>
            <Title>기술분야별 포럼소식 조회수 통계</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <ChartSection key={submitKey} searchState={searchState} />
            <BottomSection />
        </>
    );
};

export default ForumNewsStatistical;
