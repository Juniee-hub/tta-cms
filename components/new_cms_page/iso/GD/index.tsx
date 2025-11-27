'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import { useGDListQuery, GDListParams } from './api';

export interface SearchType {
    searchValue: string;
    searchValue1: string;
    searchValue2: string;
    searchValue3: string;
    searchValue4: string;
    searchValue5: string;
    searchValue6: string;
    searchValue7: string;
    searchValue8: string;
}

const GD = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
        searchValue1: '0',
        searchValue2: '',
        searchValue3: '',
        searchValue4: '',
        searchValue5: '',
        searchValue6: '',
        searchValue7: '',
        searchValue8: '',
    });

    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [isSearched, setIsSearched] = useState(true); // 초기 로드 시에도 API 호출

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const params: GDListParams = {
        searchKeyword: searchState.searchValue,
        searchValue1: searchState.searchValue1,
        searchValue2: searchState.searchValue2,
        searchValue3: searchState.searchValue3,
        searchValue4: searchState.searchValue4,
        searchValue5: searchState.searchValue5,
        searchValue6: searchState.searchValue6,
        searchValue7: searchState.searchValue7,
        searchValue8: searchState.searchValue8,
        page: currentPage - 1,
        size: 10,
        sort: 'regDate,desc',
    };

    // ✅ React Query
    const { data, isLoading, refetch } = useGDListQuery(params, isSearched);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({ ...prev, [key]: value }));
    };

    const onSubmit = () => {
        console.log('🔍 검색 버튼 클릭 - API 호출 시작', params);
        refetch(); // 수동 refetch 트리거
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.GD}?page=${pageNumber}`);
    };

    const handleRowSelect = (no: string) => {
        setSelectedRows((prev) => (prev.includes(no) ? prev.filter((rowNo) => rowNo !== no) : [...prev, no]));
    };

    return (
        <div className="h-auto flex-1 rounded-[10px] bg-white p-[20px_20px_40px_20px]">
            <Title>GD 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />

            <TableSection
                gdList={data?.content ?? []}
                totalCount={data?.totalElements ?? 0}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                handleRowSelect={handleRowSelect}
                loading={isLoading}
                searchState={searchState}
            />

            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={data?.totalElements ?? 0} selectedRows={selectedRows} />
        </div>
    );
};

export default GD;
