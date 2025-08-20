'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';

export interface SearchType {
    committeeType: string;
    specializedCommitteeType: string;
    state: string;
    version: string;
}

export interface DateType {
    enactmentStartDate: string;
    enactmentEndDate: string;
    revisionStartDate: string;
    revisionEndDate: string;
    verificationStartDate: string;
    verificationEndDate: string;
}

const DomesticStandard = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        committeeType: '전체',
        specializedCommitteeType: '전체',
        state: '전체',
        version: '1.0',
    });
    const [dateState, setDateState] = useState<DateType>({
        enactmentStartDate: '',
        enactmentEndDate: '',
        revisionStartDate: '',
        revisionEndDate: '',
        verificationStartDate: '',
        verificationEndDate: '',
    });

    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleDateChange = (key: keyof DateType, value: string) => {
        setDateState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.DOMESTIC_STANDARD}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>국가표준관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onDateChange={handleDateChange} onSubmit={onSubmit} />
            <TableSection totalCount={10} selectedRows={selectedRows} setSelectedRows={setSelectedRows} handleRowSelect={handleRowSelect} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default DomesticStandard;
