'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISE } from '@/constants/routes';
import { BOARD_TYPES, SITE_CODES } from '../api/board';
import { useGetBoardList } from '../hooks/useBoardQueries';

export interface SearchType {
    searchValue: string;
}

const BoardPublications = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [keyword, setKeyword] = useState<string>('');
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // API 호출
    const { data, isLoading, error } = useGetBoardList({
        siteCodeId: SITE_CODES.EXPERT,         // 8: 국제표준전문가
        boardType: BOARD_TYPES.PUBLICATIONS,   // 1000000747: 발간물
        page: currentPage - 1,                  // 0-based pagination
        size: 10,
        searchType: 'title',
        keyword: keyword || undefined,
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.BOARD.PUBLICATIONS}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSubmit = () => {
        // 검색 키워드 업데이트 및 1페이지로 이동
        setKeyword(searchState.searchValue);
        router.push(`${ISE.BOARD.PUBLICATIONS}?page=1`);
    };

    const boardList = data?.result?.boardList?.content || [];
    const totalElements = data?.result?.boardList?.totalElements || 0;
    const totalPages = data?.result?.boardList?.totalPages || 0;

    return (
        <>
            <Title>발간물 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection
                totalCount={totalElements}
                boardList={boardList}
                isLoading={isLoading}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                handleRowSelect={handleRowSelect}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={boardList.length}
                totalCount={totalElements}
                totalPages={totalPages}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
            />
        </>
    );
};

export default BoardPublications;
