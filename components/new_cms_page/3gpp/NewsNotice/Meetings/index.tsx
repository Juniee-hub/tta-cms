'use client';

import { useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import CalendarSection from './CalendarSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import dayjs from 'dayjs';
import { ceil } from 'lodash';

const baseData = {
    id: '00',
    title: '회의명',
    date: '2025.05.23 05:00 ~ 18:00',
    place: '회의장소 명',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseData,
    id: '0' + i,
}));

export interface SearchType {
    state: string;
    workingGroup: string;
    classification: string;
    isHost: string;
    searchValue: string;
}
enum MeetingType {
    FACE = 'Face to Face',
    ONLINE = 'Online',
}
enum MeetingState {
    SCHEDULED = '예정',
    IN_PROGRESS = '진행',
    COMPLETED = '종료',
    CANCELED = '취소',
}
export type SearchCondition = {
    mfType: 'M' | 'F';
    state: MeetingState;
    groupSeq: number;
    type: MeetingType;
    isHostedByTta: 'Y' | 'N';
    title: string;
    keyword: string;
    startDate: string;
    endDate: string;
};

const Meetings = () => {
    //New
    const path = usePathname();

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;

    const pageSize = 10;
    const blockSize = 10;

    const router = useRouter();

    const submittedCondition = useRef<Partial<SearchCondition>>({});

    //Data fetching
    const {
        data: scheduleApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['schedules', currentPage, submittedCondition.current],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/std-schedules`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage - 1,
                    size: pageSize,
                    //search conditions
                    mfType: 'M',
                },
            });
            console.log('response.data.data.scheduleList: ', response.data.data.scheduleList);
            return response.data.data.scheduleList;
        },
    });
    const scheduleContent = scheduleApiResponse?.content.map((item) => ({
        id: item.rowNum,
        stdScheduleId: item.stdScheduleId,
        mfType: item.mfType,
        state: item.state,
        groupSeq: item.groupSeq,
        workingGroup: item.relatedOrg,
        classification: item.type,
        title: item.title,
        startDate: dayjs(item.startDate).format('YYYY-MM-DD HH:mm:ss'),
        endDate: dayjs(item.endDate).format('YYYY-MM-DD HH:mm:ss'),
        date: `${dayjs(item.startDate).format('YYYY.MM.DD HH:mm:ss')} ~ ${dayjs(item.endDate).format('YYYY.MM.DD HH:mm:ss')}`,
        place: item.location,
        isHost: 'Y' === item.isHostedByTta ? '주최' : '미주최',
        registerDate: dayjs(item.createdDate).format('YYYY-MM-DD HH:mm:ss'),
        updatedDate: dayjs(item.updatedDate).format('YYYY-MM-DD HH:mm:ss'),
    }));

    //OG code
    const [searchState, setSearchState] = useState<SearchType>({
        state: '전체',
        workingGroup: '전체',
        classification: '전체',
        isHost: '전체',
        searchValue: '',
    });
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [isCalendarView, setIsCalendarView] = useState(false);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleCalendarView = () => {
        setIsCalendarView((prev) => !prev);
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        //console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true}></LoadingDialog>;
    return (
        <>
            <Title>News/Notice</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} onStartDateChange={setStartDate} onEndDateChange={setEndDate} />
            {isCalendarView ? (
                <>
                    <CalendarSection totalCount={10} handleCalendarView={handleCalendarView} mockData={mockData} />
                    <BottomSection isCalendarView={true} />
                </>
            ) : (
                <>
                    <TableSection totalCount={10} handleCalendarView={handleCalendarView} listData={scheduleContent} />
                    <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(scheduleApiResponse.totalElements / pageSize)} />
                </>
            )}
        </>
    );
};

export default Meetings;
