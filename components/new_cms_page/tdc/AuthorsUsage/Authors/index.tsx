'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import { TDC } from '@/constants/routes';

export interface SearchType {
    searchValue: string;
}

const Authors = () => {
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onPageChange = (pageNumber: number) => {
        router.push(`${TDC.SETTINGS.TERM_SUB_CATEGORY}?page=${pageNumber}`);
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    return (
        <>
            <Title>집필위원 및 사용현황</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection selectedRows={selectedRows} setSelectedRows={setSelectedRows} handleRowSelect={handleRowSelect} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} selectedRows={selectedRows} />
        </>
    );
};

export default Authors;
