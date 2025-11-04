'use client';

import { useState, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import TabSection from './TabSection';
import { ISE } from '@/constants/routes';
import { useGetCMSExpertList } from '../hooks/useMemberQueries';

export interface SearchType {
    searchValue: string;
}

export type TapType = '전체' | '전문가' | '명장' | '준명장';

const ExpertManagement = () => {
    const [currentTap, setCurrentTap] = useState<TapType>('전체');
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const pageSize = 10;
    const router = useRouter();
    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    // API 파라미터 구성
    const apiParams = useMemo(() => {
        const params: any = {
            page: currentPage - 1,
            size: pageSize,
            sortColumn: 'NM', // 기본 정렬: 이름
            sortOrder: 'DESC', // 기본 정렬 순서: 내림차순
        };

        if (searchState.searchValue) {
            params.searchValue = searchState.searchValue;
            params.searchCode = '01'; // 기본 검색 코드 (실제 값에 맞게 조정 필요)
        }

        // 탭에 따른 필터링 (전문가, 명장, 준명장)
        // 실제 API에서 지원하는 경우 추가
        // if (currentTap !== '전체') {
        //     params.expertType = currentTap;
        // }

        return params;
    }, [currentPage, pageSize, searchState.searchValue, currentTap]);

    // 전문가 목록 조회
    const { data: expertListData, isLoading } = useGetCMSExpertList(apiParams);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams();
        params.set('page', pageNumber.toString());
        if (searchState.searchValue) {
            params.set('searchValue', searchState.searchValue);
        }
        router.push(`${ISE.MEMBER.EXPERT}?${params.toString()}`);
    };

    const onSubmit = () => {
        // 검색 시 첫 페이지로 이동
        const params = new URLSearchParams();
        params.set('page', '1');
        if (searchState.searchValue) {
            params.set('searchValue', searchState.searchValue);
        }
        router.push(`${ISE.MEMBER.EXPERT}?${params.toString()}`);
    };

    const totalCount = expertListData?.totalCount || 0;
    const experts = expertListData?.experts || [];

    return (
        <>
            <Title>전문가 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            <TableSection
                experts={experts}
                isLoading={isLoading}
                totalCount={totalCount}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                handleRowSelect={handleRowSelect}
                currentTap={currentTap}
                searchState={searchState}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                totalCount={totalCount}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                searchState={searchState}
            />
        </>
    );
};

export default ExpertManagement;
