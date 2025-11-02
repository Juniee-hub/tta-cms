'use client';

import { useMemo } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import { useBoardList } from '../hooks/useNotificationYard';

export interface SearchType {
    siteCodeId: string;
    boardType: string;
    searchType: string;
    keyword: string;
}

const NotificationCenterPressRelease = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const currentPage = Number(searchParams?.get('page')) || 1;
    const pageSize = 20;
    const blockSize = 10;

    // URL 파라미터에서 검색 조건 읽기
    const siteCodeId = searchParams?.get('siteCodeId') || '10'; // ISO 사이트
    const boardType = searchParams?.get('boardType') || '16'; // 보도자료
    const searchType = searchParams?.get('searchType') || 'title';
    const keyword = searchParams?.get('keyword') || '';

    // SearchSection에 전달할 객체
    const searchState: SearchType = useMemo(
        () => ({
            siteCodeId,
            boardType,
            searchType,
            keyword,
        }),
        [siteCodeId, boardType, searchType, keyword]
    );

    // API 호출 파라미터 구성
    const apiParams = useMemo(
        () => ({
            page: currentPage - 1, // 0-based
            size: pageSize,
            siteCodeId: siteCodeId || undefined,
            boardType: boardType || undefined,
            searchType: searchType as 'title' | 'createdDate' | 'creator' | 'creatorNm' | 'content',
            keyword: keyword || undefined,
        }),
        [currentPage, pageSize, siteCodeId, boardType, searchType, keyword]
    );

    // 게시판 목록 조회
    const { data: boardData, isLoading } = useBoardList(apiParams);

    // 검색 submit 핸들러
    const handleSearchSubmit = (newSearchState: SearchType) => {
        const params = new URLSearchParams();
        params.set('page', '1');

        if (newSearchState.siteCodeId) params.set('siteCodeId', newSearchState.siteCodeId);
        if (newSearchState.boardType) params.set('boardType', newSearchState.boardType);
        if (newSearchState.searchType) params.set('searchType', newSearchState.searchType);
        if (newSearchState.keyword) params.set('keyword', newSearchState.keyword);

        router.push(`${pathname}?${params.toString()}`);
    };

    // 페이지 변경 핸들러
    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams?.toString());
        params.set('page', pageNumber.toString());
        router.push(`${pathname}?${params.toString()}`);
    };

    const totalCount = boardData?.boardList?.totalElements || 0;
    const listData = boardData?.boardList?.content || [];

    return (
        <>
            <SubTitle className="text-[15px]">보도자료/행사</SubTitle>
            <SearchSection searchState={searchState} onSubmit={handleSearchSubmit} />
            <TableSection listData={listData} totalCount={totalCount} isLoading={isLoading} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={totalCount} pageSize={pageSize} />
        </>
    );
};

export default NotificationCenterPressRelease;
