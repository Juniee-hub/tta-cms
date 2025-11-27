'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import TabSection from './TabSection';
import { useGetOverviewList } from './api';

export interface SearchType {
    specializedCommittee: string;
    searchKeyword: string;
}

export type TapType = 'JTC1' | 'ISO' | 'IEC';

// Tab Type을 cmtType으로 변환하는 함수
const getCmtType = (tapType: TapType): 'A' | 'B' | 'C' => {
    const cmtTypeMap: Record<TapType, 'A' | 'B' | 'C'> = {
        JTC1: 'A',
        ISO: 'B',
        IEC: 'C',
    };
    return cmtTypeMap[tapType];
};

const Outline = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const path = usePathname();

    const tapParam = searchParams?.get('tap');
    const initialTap = tapParam === 'ISO' || tapParam === 'IEC' || tapParam === 'JTC1' ? (tapParam as TapType) : 'JTC1';
    const [currentTap, setCurrentTap] = useState<TapType>(initialTap);

    useEffect(() => {
        if (initialTap !== currentTap) {
            setCurrentTap(initialTap);
        }
    }, [initialTap, currentTap]);

    const searchKeywordParam = searchParams?.get('searchKeyword') || '';
    const specializedCommitteeParam = searchParams?.get('committee') || '';

    // 디버깅용 로그
    if (process.env.NODE_ENV === 'development') {
        console.log('🔍 [Outline] URL 파라미터:', {
            searchKeywordParam,
            specializedCommitteeParam,
            searchParams: searchParams?.toString(),
        });
    }

    const searchState = useMemo<SearchType>(() => ({
        specializedCommittee: specializedCommitteeParam || '전체',
        searchKeyword: searchKeywordParam,
    }), [specializedCommitteeParam, searchKeywordParam]);

    const handleSearchSubmit = (newSearchState: SearchType) => {
        const params = new URLSearchParams();

        // tap 파라미터 유지
        if (currentTap) {
            params.set('tap', currentTap);
        }

        // 페이지는 항상 1로 리셋
        params.set('page', '1');

        // 검색어 파라미터 설정
        if (newSearchState.searchKeyword && newSearchState.searchKeyword.trim()) {
            params.set('searchKeyword', newSearchState.searchKeyword.trim());
        }

        // 전문위원회 파라미터 설정
        if (newSearchState.specializedCommittee && newSearchState.specializedCommittee !== '전체') {
            params.set('committee', newSearchState.specializedCommittee);
        }

        const queryString = params.toString();
        router.push(queryString ? `${path}?${queryString}` : path);
    };

    const handleTabChange = (tap: TapType) => {
        setCurrentTap(tap);
        const params = new URLSearchParams();
        params.set('tap', tap);
        params.set('page', '1');

        // 검색 파라미터 유지
        if (searchKeywordParam) {
            params.set('searchKeyword', searchKeywordParam);
        }
        if (specializedCommitteeParam && specializedCommitteeParam !== '전체') {
            params.set('committee', specializedCommitteeParam);
        }

        const queryString = params.toString();
        router.push(queryString ? `${path}?${queryString}` : path);
    };

    const currentPage = Number(searchParams?.get('page')) || 1;

    // API 호출
    const apiParams = useMemo(() => {
        const params: any = {
            cmtType: getCmtType(currentTap),
            page: currentPage - 1, // API는 0부터 시작
            size: 10,
            sort: 'no,desc',
        };

        // 검색어 파라미터
        if (searchKeywordParam && searchKeywordParam.trim()) {
            params.searchKeyword = searchKeywordParam.trim();
        }

        // 전문위원회 파라미터 - URL에서 읽은 값이 있고 '전체'가 아니면 전달
        if (specializedCommitteeParam && specializedCommitteeParam.trim() && specializedCommitteeParam !== '전체') {
            params.specializedCommittee = specializedCommitteeParam.trim();
        }

        // 디버깅용 로그
        if (process.env.NODE_ENV === 'development') {
            console.log('📡 [Outline] API 파라미터:', params);
        }

        return params;
    }, [currentPage, currentTap, searchKeywordParam, specializedCommitteeParam]);

    const { data, isLoading, isError } = useGetOverviewList(apiParams);

    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams?.toString());
        params.set('page', pageNumber.toString());
        const queryString = params.toString();
        router.push(queryString ? `${path}?${queryString}` : path);
    };

    const overviewList = data?.overviewList?.content || [];
    const totalCount = data?.overviewList?.totalElements || 0;
    const totalPages = data?.overviewList?.totalPages || 0;

    // cmtType 계산
    const cmtType = useMemo(() => getCmtType(currentTap), [currentTap]);

    return (
        <>
            <Title>개요 관리</Title>
            <TabSection currentTap={currentTap} onTapChange={handleTabChange} />
            <SearchSection searchState={searchState} onSubmit={handleSearchSubmit} cmtType={cmtType} />
            <TableSection
                data={overviewList}
                totalCount={totalCount}
                isLoading={isLoading}
                isError={isError}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={overviewList.length}
                totalCount={totalPages}
            />
        </>
    );
};

export default Outline;
