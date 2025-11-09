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
    const specializedCommitteeParam = searchParams?.get('committee') || '전체';

    const searchState = useMemo<SearchType>(() => ({
        specializedCommittee: specializedCommitteeParam,
        searchKeyword: searchKeywordParam,
    }), [specializedCommitteeParam, searchKeywordParam]);

    const handleSearchSubmit = (newSearchState: SearchType) => {
        const params = new URLSearchParams(searchParams?.toString());
        params.set('page', '1');

        if (newSearchState.searchKeyword) {
            params.set('searchKeyword', newSearchState.searchKeyword);
        } else {
            params.delete('searchKeyword');
        }

        if (newSearchState.specializedCommittee && newSearchState.specializedCommittee !== '전체') {
            params.set('committee', newSearchState.specializedCommittee);
        } else {
            params.delete('committee');
        }

        const queryString = params.toString();
        router.push(queryString ? `${path}?${queryString}` : path);
    };

    const handleTabChange = (tap: TapType) => {
        setCurrentTap(tap);
        const params = new URLSearchParams(searchParams?.toString());
        params.set('tap', tap);
        params.set('page', '1');
        const queryString = params.toString();
        router.push(queryString ? `${path}?${queryString}` : path);
    };

    const currentPage = Number(searchParams?.get('page')) || 1;

    // API 호출
    const apiParams = useMemo(() => ({
        cmtType: getCmtType(currentTap),
        page: currentPage - 1, // API는 0부터 시작
        size: 10,
        sort: 'no,desc',
        searchKeyword: searchKeywordParam || undefined,
        specializedCommittee: specializedCommitteeParam !== '전체' ? specializedCommitteeParam : undefined,
    }), [currentPage, currentTap, searchKeywordParam, specializedCommitteeParam]);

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

    return (
        <>
            <Title>개요 관리</Title>
            <TabSection currentTap={currentTap} onTapChange={handleTabChange} />
            <SearchSection searchState={searchState} onSubmit={handleSearchSubmit} />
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
