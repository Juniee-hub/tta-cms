'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { THREE_GPP } from '@/constants/routes';

export interface SearchType {
    type: string;
    searchValue: string;
}

const CommitteeMeeting = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        type: '전체',
        searchValue: '',
    });
    const [date, setDate] = useState<Record<string, Date | null>>({
        meetingStartDate: null,
        meetingEndDate: null,
        registerStartDate: null,
        registerEndDate: null,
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

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${THREE_GPP.FFG.COMMITTEE_MEETING}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>TTA FFG</Title>
            <SearchSection date={date} setDate={setDate} searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default CommitteeMeeting;
