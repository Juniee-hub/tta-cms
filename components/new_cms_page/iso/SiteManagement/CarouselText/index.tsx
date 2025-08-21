'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';

export interface SearchType {
    state: string;
    value: string;
}

const SiteManagementCarouselText = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        value: '',
        state: '전체',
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

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.SITE_MANAGEMENT.CAROUSEL_TEXT}?page=${pageNumber}`);
    };

    return (
        <>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={5} selectedRows={selectedRows} setSelectedRows={setSelectedRows} handleRowSelect={handleRowSelect} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} selectedRows={selectedRows} setSelectedRows={setSelectedRows} />
        </>
    );
};

export default SiteManagementCarouselText;
