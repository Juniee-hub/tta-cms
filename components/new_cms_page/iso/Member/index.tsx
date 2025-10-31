'use client';

import Title from '@/components/ui/new-cms/Title';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import { useMemberList } from './hooks/useMember';

// 검색 타입 확장
export interface SearchType {
    searchValue1: string; // 검색 대상 (0:전체, 1:이름, 2:소속, 3:직위, 4:아이디)
    searchKeyword: string; // 검색어
    searchValue2: string; // 위원 상태 (Y:정상, N:탈퇴, D:휴면)
    searchValue3: string; // 전문위원회 마스터 코드 (TC/SC/WG 등)
    searchValue4: string; // 전문위원회 고유번호
    searchValue5: string; // 위원회 소속 여부 (E:소속 있음)
}

const Member = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const path = usePathname();
    
    const currentPage = Number(searchParams?.get('page')) || 1;
    const pageSize = 10;
    const blockSize = 10;

    // URL 파라미터에서 검색 조건 읽기 (원시값으로 먼저 추출)
    const searchValue1 = searchParams?.get('searchValue1') || '0';
    const searchKeyword = searchParams?.get('searchKeyword') || '';
    const searchValue2 = searchParams?.get('searchValue2') || '';
    const searchValue3 = searchParams?.get('searchValue3') || '';
    const searchValue4 = searchParams?.get('searchValue4') || '';
    const searchValue5 = searchParams?.get('searchValue5') || '';

    // SearchSection에 전달할 객체 (useMemo로 메모이제이션)
    const searchState: SearchType = useMemo(() => ({
        searchValue1,
        searchKeyword,
        searchValue2,
        searchValue3,
        searchValue4,
        searchValue5,
    }), [searchValue1, searchKeyword, searchValue2, searchValue3, searchValue4, searchValue5]);

    // API 호출 파라미터 구성 (useMemo로 메모이제이션하여 무한 리렌더링 방지)
    const apiParams = useMemo(() => ({
        pageNumber: currentPage - 1, // 0-based
        pageSize,
        searchValue1,
        searchKeyword,
        searchValue2,
        searchValue3,
        searchValue4,
        searchValue5,
    }), [currentPage, pageSize, searchValue1, searchKeyword, searchValue2, searchValue3, searchValue4, searchValue5]);

    // 회원 목록 조회 (한 곳에서만!)
    const { data: memberData, isLoading } = useMemberList(apiParams);

    // 검색 submit 핸들러
    const handleSearchSubmit = (newSearchState: SearchType) => {
        const params = new URLSearchParams();
        params.set('page', '1');
        
        if (newSearchState.searchValue1 !== '0') params.set('searchValue1', newSearchState.searchValue1);
        if (newSearchState.searchKeyword) params.set('searchKeyword', newSearchState.searchKeyword);
        if (newSearchState.searchValue2) params.set('searchValue2', newSearchState.searchValue2);
        if (newSearchState.searchValue3) params.set('searchValue3', newSearchState.searchValue3);
        if (newSearchState.searchValue4) params.set('searchValue4', newSearchState.searchValue4);
        if (newSearchState.searchValue5) params.set('searchValue5', newSearchState.searchValue5);

        router.push(`${path}?${params.toString()}`);
    };

    // 페이지 변경 핸들러
    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams?.toString());
        params.set('page', pageNumber.toString());
        router.push(`${path}?${params.toString()}`);
    };

    const totalCount = memberData?.totalCount || 0;
    const listData = memberData?.list || [];

    return (
        <>
            <Title>회원 관리</Title>
            <SearchSection 
                searchState={searchState} 
                onSubmit={handleSearchSubmit} 
            />
            <TableSection 
                listData={listData}
                totalCount={totalCount}
                isLoading={isLoading}
                searchParams={searchState}
            />
            <BottomSection 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={blockSize} 
                totalCount={totalCount}
                pageSize={pageSize}
            />
        </>
    );
};

export default Member;