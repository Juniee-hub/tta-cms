'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import TabSection from './TabSection';
import { ISO } from '@/constants/routes';
import { useExpertCommitteeListQuery, ExpertCommitteeListParams } from './api';

export interface SearchType {
    searchValue: string;
    searchValue1: string; // 검색 대상 (0:전체, 1:SC약어, 2:WG약어, 3:간사국, 4:대표전문위원명)
    searchValue2: string; // 상태 필터 (A:운영, B:정지, C:폐지)
}

export type TapType = 'JTC1' | 'ISO' | 'IEC';

// 탭을 API 파라미터로 변환
const TAP_TO_API_VALUE: Record<TapType, string> = {
    JTC1: 'A',
    ISO: 'B',
    IEC: 'C',
};

const SpecializedCommittee = () => {
    const [currentTap, setCurrentTap] = useState<TapType>('JTC1');
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
        searchValue1: '0', // 기본값: 전체
        searchValue2: '', // 기본값: 전체
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const params: ExpertCommitteeListParams = {
        tabPos3: TAP_TO_API_VALUE[currentTap],
        searchValue1: searchState.searchValue1,
        searchKeyword: searchState.searchValue,
        searchValue2: searchState.searchValue2,
        page: currentPage - 1,
        size: 10,
        sort: 'regDate,desc', // 등록일 기준 내림차순
    };

    // ✅ React Query
    const { data, isLoading, refetch } = useExpertCommitteeListQuery(params);

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.SPECIALIZED_COMMITTEE}?page=${pageNumber}`);
    };

    const onSubmit = () => {
        console.log('🔍 검색 버튼 클릭 - API 호출 시작', params);
        refetch(); // 수동 refetch 트리거
    };

    // 탭 변경 시 페이지 초기화
    const handleTapChange = (tap: TapType) => {
        setCurrentTap(tap);
        router.push(`${ISO.SPECIALIZED_COMMITTEE}?page=1`);
    };

    return (
        <>
            <Title>전문위원회 관리</Title>
            <TabSection currentTap={currentTap} onTapChange={handleTapChange} />
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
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