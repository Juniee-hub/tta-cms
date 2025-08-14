'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import { FFW } from '@/constants/routes';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import BottomSection from './BottomSection';
import CalendarSection from './CalendarSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

const mockData = [
    {
        id: '00',
        title: '회의명',
        date: '2025.05.23 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '01',
        title: '회의명',
        date: '2025.05.23 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '02',
        title: '회의명',
        date: '2025.05.23 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '03',
        title: '회의명',
        date: '2025.05.26 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '04',
        title: '회의명',
        date: '2025.05.27 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '05',
        title: '회의명',
        date: '2025.05.28 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '06',
        title: '회의명',
        date: '2025.06.02 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '07',
        title: '회의명',
        date: '2025.06.02 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '08',
        title: '회의명',
        date: '2025.06.02 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '09',
        title: '회의명',
        date: '2025.06.02 05:00 ~ 18:00',
        place: '회의장소 명',
    },
];

export interface SearchType {
    count: string;
    searchValue: string;
}

const Meeting = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        count: '10',
        searchValue: '',
    });
    const [isCalendarView, setIsCalendarView] = useState(false);

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['meeting', isCalendarView],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/meetings${isCalendarView ? '/calendar' : ''}`;
            const response = await axios.get(apiUrl);
            return response.data.data.meetingList;
        },
        select: (data: any) => {
            return data.content.map((meeting: any) => ({
                ...meeting,
                id: meeting.rowNum,
                title: meeting.title,
                date: dayjs(meeting.startDate).format('YYYY.MM.DD HH:mm') + ' ~ ' + dayjs(meeting.endDate).format('HH:mm'),
                place: meeting.meetingPlace,
            }));
        },
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;

    const router = useRouter();

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const handleCalendarView = () => {
        setIsCalendarView((prev) => !prev);
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        //console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${FFW.MEETING.DEFAULT}?page=${pageNumber}`);
    };

    if (isLoading || !rawData)
        return (
            <>
                <LoadingDialog isLoading={true} />
            </>
        );

    return (
        <>
            <Title>회의일정(국내)</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            {isCalendarView ? (
                <>
                    <CalendarSection totalCount={10} handleCalendarView={handleCalendarView} mockData={rawData} />
                    <BottomSection />
                </>
            ) : (
                <>
                    <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={10} handleCalendarView={handleCalendarView} mockData={rawData} />
                    <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
                </>
            )}
        </>
    );
};

export default Meeting;
