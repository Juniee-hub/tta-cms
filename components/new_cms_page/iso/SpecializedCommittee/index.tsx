'use client';

import { useMemo } from 'react';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import TabSection from './TabSection';
import { ISO } from '@/constants/routes';
import { useExpertCommitteeListQuery, ExpertCommitteeListParams } from './api';

export interface SearchType {
    searchValue1: string; // 검색 대상 (0:전체, 1:SC약어, 2:WG약어, 3:간사국, 4:대표전문위원명)
    searchKeyword: string; // 검색어
    searchValue2: string; // 상태 필터 (A:운영, B:정지, C:폐지)
}

export type TapType = 'JTC1' | 'ISO' | 'IEC';

// 탭을 API 파라미터로 변환
const TAP_TO_API_VALUE: Record<TapType, string> = {
    JTC1: 'A',
    ISO: 'B',
    IEC: 'C',
};

const SPECIALIZED_TABS: TapType[] = ['JTC1', 'ISO', 'IEC'];

const SpecializedCommittee = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const currentPage = Number(searchParams?.get('page')) || 1;
    const tabParam = (searchParams?.get('tab') as TapType) || 'JTC1';
    const currentTap: TapType = SPECIALIZED_TABS.includes(tabParam) ? tabParam : 'JTC1';

    const searchValue1 = searchParams?.get('searchValue1') || '0';
    const searchKeyword = searchParams?.get('searchKeyword') || '';
    const searchValue2 = searchParams?.get('searchValue2') || '';

    const searchState = useMemo<SearchType>(() => ({
        searchValue1,
        searchKeyword,
        searchValue2,
    }), [searchValue1, searchKeyword, searchValue2]);

    const queryParams: ExpertCommitteeListParams = useMemo(() => ({
        tabPos3: TAP_TO_API_VALUE[currentTap],
        searchValue1,
        searchKeyword,
        searchValue2,
        page: Math.max(currentPage - 1, 0),
        size: 10,
        sort: 'regDate,desc',
    }), [currentTap, searchKeyword, searchValue1, searchValue2, currentPage]);

    const { data, isLoading } = useExpertCommitteeListQuery(queryParams);

    const handleSearchSubmit = (newSearchState: SearchType) => {
        const params = new URLSearchParams();
        params.set('tab', currentTap);
        params.set('page', '1');

        if (newSearchState.searchValue1 && newSearchState.searchValue1 !== '0') {
            params.set('searchValue1', newSearchState.searchValue1);
        }

        if (newSearchState.searchKeyword) {
            params.set('searchKeyword', newSearchState.searchKeyword);
        }

        if (newSearchState.searchValue2) {
            params.set('searchValue2', newSearchState.searchValue2);
        }

        router.push(`${pathname}?${params.toString()}`);
    };

    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams?.toString());
        params.set('page', pageNumber.toString());
        router.push(`${pathname}?${params.toString()}`);
    };

    const handleTapChange = (tap: TapType) => {
        const params = new URLSearchParams(searchParams?.toString());
        params.set('tab', tap);
        params.set('page', '1');
        router.push(`${pathname}?${params.toString()}`);
    };

    return (
        <>
            <Title>전문위원회 관리</Title>
            <TabSection currentTap={currentTap} onTapChange={handleTapChange} />
            <SearchSection searchState={searchState} onSubmit={handleSearchSubmit} />
            <TableSection 
                expertCommitteeList={data?.content ?? []} 
                totalCount={data?.totalElements ?? 0} 
                loading={isLoading}
            />
            <BottomSection 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={10} 
                totalCount={data?.totalElements ?? 0}
                pageSize={10}
                currentTap={currentTap}
                searchState={searchState}
            />
        </>
    );
};

export default SpecializedCommittee;