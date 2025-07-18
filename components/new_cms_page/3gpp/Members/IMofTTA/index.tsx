'use client';

import Title from '@/components/ui/new-cms/Title';
import dayjs from 'dayjs';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    searchValue: string;
}

const IMofTTA = () => {
    const urlPath = usePathname();

    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        const submitData = {
            startDate: dayjs(startDate).format('YYYY-MM-DD') || '',
            endDate: dayjs(endDate).format('YYYY-MM-DD') || '',
            ...searchState,
        };
        console.log('submitData', submitData);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${urlPath}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>3GPP Members</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onStartDateChange={setStartDate} onEndDateChange={setEndDate} onSubmit={onSubmit} />
            <TableSection totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default IMofTTA;
