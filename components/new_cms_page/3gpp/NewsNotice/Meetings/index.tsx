'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import CalendarSection from './CalendarSection';
import { THREE_GPP } from '@/constants/routes';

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
    state: string;
    workingGroup: string;
    classification: string;
    isHost: string;
    searchValue: string;
}

const Meetings = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        state: '전체',
        workingGroup: '전체',
        classification: '전체',
        isHost: '전체',
        searchValue: '',
    });
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const [isCalendarView, setIsCalendarView] = useState(false);
    const router = useRouter();

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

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
        router.push(`${THREE_GPP.NEWS_NOTICE.MEETINGS}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>News/Notice</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} onStartDateChange={setStartDate} onEndDateChange={setEndDate} />
            {isCalendarView ? (
                <>
                    <CalendarSection totalCount={10} handleCalendarView={handleCalendarView} mockData={mockData} />
                    <BottomSection />
                </>
            ) : (
                <>
                    <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={10} handleCalendarView={handleCalendarView} />
                    <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
                </>
            )}
        </>
    );
};

export default Meetings;
