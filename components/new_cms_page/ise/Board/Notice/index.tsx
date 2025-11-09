'use client';

import { useMemo, useState } from 'react';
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
    sortCount: '10개' | '20개' | '40개';
    sortOption: '내림차순' | '오름차순';
    sortType: '등록일시' | '제목' | '조회순';
    searchField: '전체' | '제목' | '작성자';
}

const BoardNotice = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
        sortCount: '10개',
        sortOption: '내림차순',
        sortType: '등록일시',
        searchField: '전체',
    });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const pageSize = useMemo(() => parseInt(searchState.sortCount.replace('개', ''), 10) || 10, [searchState.sortCount]);
    const searchTypeParam = useMemo(() => {
        switch (searchState.searchField) {
            case '제목':
                return 'title';
            case '작성자':
                return 'regNm';
            default:
                return undefined;
        }
    }, [searchState.searchField]);

    const { data, isLoading, error } = useGetBoardList({
        siteCodeId: SITE_CODES.EXPERT,     // 8: 국제표준전문가
        boardType: BOARD_TYPES.NOTICE,     // 12: 공지사항
        page: currentPage - 1,             // 0-based pagination
        size: pageSize,
        searchType: searchTypeParam,
        keyword: searchState.searchValue || undefined,
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.BOARD.NOTICE}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSubmit = () => {
        // 검색 시 1페이지로 이동
        router.push(`${ISE.BOARD.NOTICE}?page=1`);
    };

    const boardList = data?.result?.boardList?.content || [];
    const totalElements = data?.result?.boardList?.totalElements || 0;
    const totalPages = data?.result?.boardList?.totalPages || 0;

    return (
        <>
            <Title>공지사항 관리</Title>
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
                totalCount={totalElements}
                totalPages={totalPages}
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
            />
        </>
    );
};

export default BoardNotice;
