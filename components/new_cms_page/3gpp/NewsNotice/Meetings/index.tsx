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
    const path = usePathname();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const pageSize = 10;
    const blockSize = 10;
    const router = useRouter();

    const submittedCondition = useRef<Partial<SearchCondition>>({});

    const { data: wgApiResponse, isLoading: isDropdownLoading } = useQuery({
        queryKey: ['workingGroupApiResponse', 'searchSection'],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/std-schedules/filters`;
            const response = await axios.get(apiUrl);

            return response.data.data.techGroupList;
        },
    });

    const trimmedWgDropdown = wgApiResponse?.map(
        (wg) => ({
            value: wg.groupSeq,
            label: wg.relatedOrg,
        })) || [];

    const wgDropdown = [{ label: '전체', value: '' }, ...trimmedWgDropdown];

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
        const formattedData = {
            ...data,
            startDate: data.startDate ? dayjs(data.startDate).format('YYYY-MM-DD') : null,
            endDate: data.endDate ? dayjs(data.endDate).format('YYYY-MM-DD') : null,
        };
        submittedCondition.current = { ...formattedData };
        const stateQuery = submittedCondition.current.state ? `&state=${encodeURIComponent(submittedCondition.current.state)}` : "";
        const groupSeqQuery = submittedCondition.current.groupSeq ? `&groupSeq=${encodeURIComponent(submittedCondition.current.groupSeq)}` : "";
        const startDateQuery = submittedCondition.current.startDate ? `&startDate=${encodeURIComponent(submittedCondition.current.startDate)}` : "";
        const endDateQuery = submittedCondition.current.endDate ? `&endDate=${encodeURIComponent(submittedCondition.current.endDate)}` : "";
        const typeQuery = submittedCondition.current.type ? `&type=${encodeURIComponent(submittedCondition.current.type)}` : "";
        const isHostedByTtaQuery = submittedCondition.current.isHostedByTta ? `&isHostedByTta=${encodeURIComponent(submittedCondition.current.isHostedByTta)}` : "";
        const keywordQuery = submittedCondition.current.keyword ? `&keyword=${encodeURIComponent(submittedCondition.current.keyword)}` : "";
        const newUrl = `${path}?page=1${stateQuery}${groupSeqQuery}${startDateQuery}${endDateQuery}${typeQuery}${isHostedByTtaQuery}${keywordQuery}`;

        router.push(newUrl);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading || isDropdownLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>News/Notice</Title>
            <SearchSection onSubmit={onSubmit} {...submittedCondition.current} wgDropdown={wgDropdown}/>
            {isCalendarView ? (
                <>
                    <CalendarSection totalCount={10} handleCalendarView={handleCalendarView} mockData={mockData} wgDropdown={wgDropdown} />
                    <BottomSection isCalendarView={true} />
                </>
            ) : (
                <>
                    <TableSection totalCount={scheduleApiResponse?.totalElements} handleCalendarView={handleCalendarView} listData={scheduleContent} />
                    <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={scheduleApiResponse?.totalPages} />
                </>
            )}
        </>
    );
};

export default Meetings;
