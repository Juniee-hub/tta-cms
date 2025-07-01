'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableInfoSection from './TableInfoSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export interface SearchType {
    range: string;
    year: string;
}

const ManageCurrentSituationList = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        range: `전체 회원사`,
        year: `YYYY년`,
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
        //console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/bpt/manage/current-situation/list?page=${pageNumber}`);
    };

    return (
        <>
            <Title>사업참가자 현황</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableInfoSection />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default ManageCurrentSituationList;
