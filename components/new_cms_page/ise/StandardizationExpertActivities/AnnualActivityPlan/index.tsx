'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISE } from '@/constants/routes';
import { useGetAnnualActivityPlanList } from '../hooks/useAdditionalActivitiesQueries';

export interface SearchType {
    searchValue: string;
}

const AnnualActivityPlan = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // 연간 활동 계획서 목록 조회
    const { data: listData, isLoading } = useGetAnnualActivityPlanList({
        loginId: searchState.searchValue || undefined,
        sort: 'REG_DD_DESC',
        page: currentPage - 1,
        size: 20,
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_ACTIVITY_PLAN}?page=${pageNumber}`);
    };

    const onSubmit = () => {
        // 검색어 변경 시 1페이지로 이동
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_ACTIVITY_PLAN}?page=1`);
    };

    const totalCount = listData?.totalElements || 0;
    const totalPages = listData?.totalPages || 0;

    return (
        <>
            <Title>연간 활동 계획서</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection data={listData?.content || []} totalCount={totalCount} isLoading={isLoading} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={20} totalCount={totalPages} />
        </>
    );
};

export default AnnualActivityPlan;
