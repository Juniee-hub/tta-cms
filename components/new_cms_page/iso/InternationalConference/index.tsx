'use client';

import { useState, useMemo } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import TabSection from './TabSection';
import CalendarSection from './CalendarSection';
import { useInternationalMeetingList } from './hooks/useInternationalConference';

export interface SearchType {
    searchValue1: string; // 검색 대상 구분
    searchValue2: string; // 위원회 구분
    searchValue3: string; // 위원회 번호
    searchKeyword: string; // 검색어
}

export type TapType = '리스트' | '캘린더';

const CALENDAR_PAGE_SIZE = 500;

const InternationalConference = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const [currentTap, setCurrentTap] = useState<TapType>('리스트');
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const currentPage = Number(searchParams?.get('page')) || 1;
    const pageSize = 10;
    const blockSize = 10;

    // URL 파라미터에서 검색 조건 읽기
    const searchValue1 = searchParams?.get('searchValue1') || '0';
    const searchValue2 = searchParams?.get('searchValue2') || '';
    const searchValue3 = searchParams?.get('searchValue3') || '';
    const searchKeyword = searchParams?.get('searchKeyword') || '';

    // SearchSection에 전달할 객체
    const searchState: SearchType = useMemo(
        () => ({
            searchValue1,
            searchValue2,
            searchValue3,
            searchKeyword,
        }),
        [searchValue1, searchValue2, searchValue3, searchKeyword]
    );

    // API 연결 - 국제회의 목록 조회
    const { data: meetingData, isLoading } = useInternationalMeetingList({
        searchValue1,
        searchValue2,
        searchValue3,
        searchKeyword,
        page: currentPage - 1, // API는 0-based, UI는 1-based
        size: pageSize,
    });

    const calendarParams = useMemo(
        () => ({
            searchValue1,
            searchValue2,
            searchValue3,
            searchKeyword,
            page: 0,
            size: CALENDAR_PAGE_SIZE,
        }),
        [searchValue1, searchValue2, searchValue3, searchKeyword]
    );

    const { data: calendarData, isLoading: isCalendarLoading } = useInternationalMeetingList(calendarParams, {
        enabled: currentTap === '캘린더',
    });

    // 검색 submit 핸들러
    const handleSearchSubmit = (newSearchState: SearchType) => {
        const params = new URLSearchParams();
        params.set('page', '1');

        if (newSearchState.searchValue1 !== '0') params.set('searchValue1', newSearchState.searchValue1);
        if (newSearchState.searchValue2) params.set('searchValue2', newSearchState.searchValue2);
        if (newSearchState.searchValue3) params.set('searchValue3', newSearchState.searchValue3);
        if (newSearchState.searchKeyword) params.set('searchKeyword', newSearchState.searchKeyword);

        router.push(`${pathname}?${params.toString()}`);
    };

    // 페이지 변경 핸들러
    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams?.toString());
        params.set('page', pageNumber.toString());
        router.push(`${pathname}?${params.toString()}`);
    };

    const totalCount = meetingData?.internationalMeetingList?.totalElements || 0;
    const listData = meetingData?.internationalMeetingList?.content || [];

    return (
        <>
            <Title>전체 국제회의</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            <SearchSection
                searchState={searchState}
                onSubmit={handleSearchSubmit}
                onStartDateChange={setStartDate}
                onEndDateChange={setEndDate}
            />
            {currentTap === '리스트' ? (
                <>
                    <TableSection
                        listData={listData}
                        totalCount={totalCount}
                        isLoading={isLoading}
                        searchParams={searchState}
                    />
                    <BottomSection
                        currentPage={currentPage}
                        onPageChange={onPageChange}
                        renderCount={blockSize}
                        totalCount={totalCount}
                        pageSize={pageSize}
                    />
                </>
            ) : (
                <CalendarSection
                    listData={calendarData?.internationalMeetingList?.content || []}
                    totalCount={calendarData?.internationalMeetingList?.totalElements || 0}
                    isLoading={isCalendarLoading}
                    searchParams={searchState}
                />
            )}
        </>
    );
};

export default InternationalConference;
