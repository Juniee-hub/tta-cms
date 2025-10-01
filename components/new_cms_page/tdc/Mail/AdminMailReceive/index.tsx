'use client';

import Title from '@/components/ui/new-cms/Title';
import { ISO } from '@/constants/routes';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import TabSection from './TabSection';

export interface SearchType {
    searchValue: string;
}

export type TapType = '전체' | '전문가' | '명장' | '준명장';

const AdminManagement = () => {
    const [currentTap, setCurrentTap] = useState<TapType>('전체');
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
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

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.SPECIALIZED_COMMITTEE}?page=${pageNumber}`);
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    return (
        <>
            <Title>전문가 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            <TableSection totalCount={10} selectedRows={selectedRows} setSelectedRows={setSelectedRows} handleRowSelect={handleRowSelect} currentTap={currentTap} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} selectedRows={selectedRows} setSelectedRows={setSelectedRows} />
        </>
    );
};

export default AdminManagement;
