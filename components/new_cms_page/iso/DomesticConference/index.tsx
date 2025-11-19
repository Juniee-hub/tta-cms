'use client';

import { useState, useMemo } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import TabSection from './TabSection';
import CalendarSection from './CalendarSection';
import { useDomesticMeetingList } from './hooks/useDomesticConference';

export interface SearchType {
    searchValue: string;
    searchValue1: string; // 검색 대상 구분
    searchValue2: string; // 위원회 구분
    searchValue3: string; // 전문위원회
}

export type TapType = '리스트' | '캘린더';

const CALENDAR_PAGE_SIZE = 500;

const DomesticConference = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const [currentTap, setCurrentTap] = useState<TapType>('리스트');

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
            searchValue: searchKeyword,
            searchValue1,
            searchValue2,
            searchValue3,
        }),
        [searchKeyword, searchValue1, searchValue2, searchValue3]
    );

    // API 호출 파라미터 구성
    const apiParams = useMemo(
        () => ({
            page: currentPage - 1, // 0-based
            size: pageSize,
            searchValue1: searchValue1 !== '0' ? searchValue1 : undefined,
            searchValue2: searchValue2 || undefined,
            searchValue3: searchValue3 || undefined,
            searchKeyword: searchKeyword || undefined,
        }),
        [currentPage, pageSize, searchValue1, searchValue2, searchValue3, searchKeyword]
    );

    // 국내회의 목록 조회
    const { data: meetingData, isLoading } = useDomesticMeetingList(apiParams);

    const calendarParams = useMemo(
        () => ({
            ...apiParams,
            page: 0,
            size: CALENDAR_PAGE_SIZE,
        }),
        [apiParams]
    );

    const { data: calendarData, isLoading: isCalendarLoading } = useDomesticMeetingList(calendarParams, {
        enabled: currentTap === '캘린더',
    });

    // 검색 submit 핸들러
    const onSubmit = (newSearchState: SearchType) => {
        const params = new URLSearchParams();
        params.set('page', '1');

        if (newSearchState.searchValue1 !== '0') params.set('searchValue1', newSearchState.searchValue1);
        if (newSearchState.searchValue2) params.set('searchValue2', newSearchState.searchValue2);
        if (newSearchState.searchValue3) params.set('searchValue3', newSearchState.searchValue3);
        if (newSearchState.searchValue) params.set('searchKeyword', newSearchState.searchValue);

        router.push(`${pathname}?${params.toString()}`);
    };

    // 페이지 변경 핸들러
    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams?.toString());
        params.set('page', pageNumber.toString());
        router.push(`${pathname}?${params.toString()}`);
    };

    const totalCount = meetingData?.domesticMeetingList?.totalElements || 0;
    const listData = meetingData?.domesticMeetingList?.content || [];

    return (
        <>
            <Title>전체 국내회의</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            <SearchSection searchState={searchState} onSubmit={onSubmit} />
            {currentTap === '리스트' ? (
                <>
                    <TableSection
                        totalCount={totalCount}
                        listData={listData}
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
                    listData={calendarData?.domesticMeetingList?.content || []}
                    totalCount={calendarData?.domesticMeetingList?.totalElements || 0}
                    isLoading={isCalendarLoading}
                />
            )}
        </>
    );
};

export default DomesticConference;
