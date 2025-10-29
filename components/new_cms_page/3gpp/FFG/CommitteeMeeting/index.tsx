'use client';

import { useMemo, useRef } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import dayjs from 'dayjs';
import LoadingDialog from '@/components/common/form/Loading';

export type SearchCondition = {
    keyword: string; // 검색어
    mStartDate: string; // 일정 시작일
    mEndDate: string; // 일정 종료일
    cStartDate: string; // 등록 시작일
    cEndDate: string; // 등록 종료일
};

const CommitteeMeeting = () => {
    const path = usePathname();

    const pageSize = 10;
    const blockSize = 10;
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // Search Condition
    const submittedCondition = useRef<Partial<SearchCondition>>({});

    // Data Fetching
    const {
        data: ffgScheduleApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['ffg-schedules', currentPage, submittedCondition.current],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/std-schedules/ffg`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage - 1,
                    size: pageSize,
                    ...(submittedCondition.current.keyword && { keyword: submittedCondition.current.keyword }),
                    ...(submittedCondition.current.mStartDate && { mStartDate: submittedCondition.current.mStartDate }),
                    ...(submittedCondition.current.mEndDate && { mEndDate: submittedCondition.current.mEndDate }),
                    ...(submittedCondition.current.cStartDate && { cStartDate: submittedCondition.current.cStartDate }),
                    ...(submittedCondition.current.cEndDate && { cEndDate: submittedCondition.current.cEndDate }),
                },
            });

            return response.data;
        },
        select: (data) => data.data.scheduleList,
    });

    const ffgScheduleList = useMemo(() => {
        return ffgScheduleApiResponse?.content.map((schedule) => ({
            id: schedule.rowNum,
            stdScheduleId: schedule.stdScheduleId,
            sessionSeq: schedule.sessionSeq,
            title: schedule.title,
            meetingDate: dayjs(schedule.startDate).format('YYYY-MM-DD HH:mm:ss') + ' ~ ' + dayjs(schedule.endDate).format('YYYY-MM-DD HH:mm:ss'),
            location: schedule.location,
            state: schedule.state,
            createdDate: dayjs(schedule.createdDate).format('YYYY-MM-DD HH:mm:ss'),
        }));
    }, [ffgScheduleApiResponse]);

    const onSubmit = async (data: SearchCondition) => {
        const formattedData = {
            ...data,
            mStartDate: data.mStartDate ? dayjs(data.mStartDate).format('YYYY-MM-DD') : '',
            mEndDate: data.mEndDate ? dayjs(data.mEndDate).format('YYYY-MM-DD') : '',
            cStartDate: data.cStartDate ? dayjs(data.cStartDate).format('YYYY-MM-DD') : '',
            cEndDate: data.cEndDate ? dayjs(data.cEndDate).format('YYYY-MM-DD') : '',
        };
        submittedCondition.current = { ...formattedData };
        const keywordQuery = submittedCondition.current.keyword ? `&keyword=${encodeURIComponent(submittedCondition.current.keyword)}` : "";
        const cStartDateQuery = submittedCondition.current.cStartDate ? `&cStartDate=${encodeURIComponent(submittedCondition.current.cStartDate)}` : "";
        const cEndDateQuery = submittedCondition.current.cEndDate ? `&cEndDate=${encodeURIComponent(submittedCondition.current.cEndDate)}` : "";
        const mStartDateQuery = submittedCondition.current.mStartDate ? `&mStartDate=${encodeURIComponent(submittedCondition.current.mStartDate)}` : "";
        const mEndDateQuery = submittedCondition.current.mEndDate ? `&mEndDate=${encodeURIComponent(submittedCondition.current.mEndDate)}` : "";
        const newUrl = `${path}?page=1${keywordQuery}${cStartDateQuery}${cEndDateQuery}${mStartDateQuery}${mEndDateQuery}`;

        router.push(newUrl);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>TTA FFG</Title>
            <SearchSection onSubmit={onSubmit} {...submittedCondition.current} />
            <TableSection totalCount={ffgScheduleApiResponse?.totalElements} listData={ffgScheduleList} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ffgScheduleApiResponse?.totalPages} />
        </>
    );
};

export default CommitteeMeeting;
