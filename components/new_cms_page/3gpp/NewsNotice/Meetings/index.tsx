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

export type SearchCondition = {
    state: string | null; // 예정 진행 종료 취소
    groupSeq: number | null;
    type: string | null; // Face To Face, Online
    isHostedByTta: string | null; // Y / N
    keyword: string; // search keyword
    startDate: string | null;
    endDate: string | null;
};

const Meetings = () => {
    //New
    const path = usePathname();

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;

    const pageSize = 10;
    const blockSize = 10;

    const router = useRouter();

    //Search Condition
    const submittedCondition = useRef<Partial<SearchCondition>>({});

    //Data fetching
    const {
        data: scheduleApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: [
            'schedules',
            currentPage,
            // useRef 객체 대신, 그 안의 값들을 직접 분해해서 사용 -> submittedCondition.current 를 그대로 넣으면 순환참조 문제 발생했었음
            submittedCondition.current.state,
            submittedCondition.current.groupSeq,
            submittedCondition.current.type,
            submittedCondition.current.isHostedByTta,
            submittedCondition.current.keyword,
            submittedCondition.current.startDate,
            submittedCondition.current.endDate,
        ],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/std-schedules`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage - 1,
                    size: pageSize,
                    //search conditions
                    mfType: 'M',
                    ...(submittedCondition.current.state && { state: submittedCondition.current.state }),
                    ...(submittedCondition.current.groupSeq && { groupSeq: submittedCondition.current.groupSeq }),
                    ...(submittedCondition.current.type && { type: submittedCondition.current.type }),
                    ...(submittedCondition.current.isHostedByTta && { isHostedByTta: submittedCondition.current.isHostedByTta }),
                    ...(submittedCondition.current.keyword && { keyword: submittedCondition.current.keyword }),
                    ...(submittedCondition.current.startDate && { startDate: submittedCondition.current.startDate }),
                    ...(submittedCondition.current.endDate && { endDate: submittedCondition.current.endDate }),
                },
            });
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

    const [isCalendarView, setIsCalendarView] = useState(false);

    const handleCalendarView = () => {
        setIsCalendarView((prev) => !prev);
    };

    const onSubmit = async (data: SearchCondition) => {
        // console.log('버튼 클릭으로 넘어온 data: ', data);
        const formattedData = {
            ...data,
            startDate: data.startDate ? dayjs(data.startDate).format('YYYY-MM-DD') : null,
            endDate: data.endDate ? dayjs(data.endDate).format('YYYY-MM-DD') : null,
        };
        // @ts-ignore
        submittedCondition.current = { ...formattedData };
        // console.log('submittedCondition.current :', submittedCondition.current);
        await refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true}></LoadingDialog>;
    return (
        <>
            <Title>News/Notice</Title>
            <SearchSection onSubmit={onSubmit} {...submittedCondition.current} />
            {isCalendarView ? (
                <>
                    <CalendarSection totalCount={10} handleCalendarView={handleCalendarView} mockData={mockData} />
                    <BottomSection isCalendarView={true} />
                </>
            ) : (
                <>
                    <TableSection totalCount={scheduleApiResponse.totalElements} handleCalendarView={handleCalendarView} listData={scheduleContent} />
                    <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(scheduleApiResponse.totalElements / pageSize)} />
                </>
            )}
        </>
    );
};

export default Meetings;
