'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import CalendarSection from './CalendarSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    count: string;
    searchValue: string;
}

const Meeting = () => {
    // "제출된 값"만 들고있는 상태 (이 값만으로 fetch)
    const [queryState, setQueryState] = useState<SearchType>({
        count: '10',
        searchValue: '',
    });

    const [isCalendarView, setIsCalendarView] = useState(false);
    const path = usePathname();
    // 페이지 사이즈는 "제출된 값" 기준
    const pageSize = useMemo(() => parseInt(queryState.count || '10', 10), [queryState.count]);
    const blockSize = 10;

    const router = useRouter();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['meeting', isCalendarView, queryState.count, queryState.searchValue, currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/meetings${isCalendarView ? '/calendar' : ''}`;
            const params = {
                size: queryState.count,
                ...(queryState.searchValue && { keyword: queryState.searchValue }),
            };
            const response = await axios.get(apiUrl, { params });
            return response.data.data.meetingList;
        },
        select: (data: any) => {
            return {
                ...data,
                content: data.content.map((meeting: any) => ({
                    ...meeting,
                    id: meeting.rowNum,
                    title: meeting.title,
                    date: dayjs(meeting.startDate).format('YYYY.MM.DD HH:mm') + ' ~ ' + dayjs(meeting.endDate).format('HH:mm'),
                    place: meeting.meetingPlace,
                })),
            };
        },
        // 선택 사항: 이전 데이터 유지로 UX 부드럽게
        // placeholderData: keepPreviousData,
    });

    const handleRowSelect = useCallback((id: string) => {
        // 선택 로직은 동일
    }, []);

    const handleCalendarView = useCallback(() => {
        setIsCalendarView((prev) => !prev);
    }, []);

    // ✅ 여기서만 부모가 상태를 갱신 -> 이때만 쿼리 재요청 + 리렌더
    const handleSearchSubmit = useCallback(
        (next: SearchType) => {
            setQueryState(next);
            router.replace(`${path}?page=1`); // 검색 시 페이지 초기화 (선택)
        },
        [router, path]
    );

    const onPageChange = useCallback(
        (pageNumber: number) => {
            router.push(`${path}?page=${pageNumber}`);
        },
        [router, path]
    );

    if (isLoading || !rawData) {
        return <LoadingDialog isLoading={true} />;
    }

    return (
        <>
            <Title>회의일정(국내)</Title>

            {/* ✅ 이제 SearchSection은 타이핑해도 부모 리렌더 없음 */}
            <SearchSection defaultValues={queryState} onSubmit={handleSearchSubmit} />

            {isCalendarView ? (
                <>
                    <CalendarSection totalCount={10} handleCalendarView={handleCalendarView} mockData={rawData.content} />
                    <BottomSection />
                </>
            ) : (
                <>
                    <TableSection selectedRows={[]} handleRowSelect={handleRowSelect} totalCount={rawData?.totalElements ?? 0} handleCalendarView={handleCalendarView} mockData={rawData.content} />
                    <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil((rawData?.totalElements ?? 0) / pageSize)} />
                </>
            )}
        </>
    );
};

export default Meeting;
