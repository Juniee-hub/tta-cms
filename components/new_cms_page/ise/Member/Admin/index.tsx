'use client';

import { useState, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISE } from '@/constants/routes';
import { useGetAdminList } from '../hooks/useMemberQueries';

export interface SearchType {
    searchValue: string;
}

const AdminManagement = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const pageSize = 10;
    const router = useRouter();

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
            params.searchCode = '01'; // 기본 검색 코드
        }

        return params;
    }, [currentPage, pageSize, searchState.searchValue]);

    // 관리자 목록 조회
    const { data: adminListData, isLoading } = useGetAdminList(apiParams);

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
        router.push(`${ISE.MEMBER.ADMIN}?${params.toString()}`);
    };

    const onSubmit = () => {
        // 검색 시 첫 페이지로 이동
        const params = new URLSearchParams();
        params.set('page', '1');
        if (searchState.searchValue) {
            params.set('searchValue', searchState.searchValue);
        }
        router.push(`${ISE.MEMBER.ADMIN}?${params.toString()}`);
    };

    const totalCount = adminListData?.totalCount || 0;
    const admins = adminListData?.admins || [];

    return (
        <>
            <Title>관리자 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection admins={admins} isLoading={isLoading} totalCount={totalCount} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={pageSize} totalCount={totalCount} />
        </>
    );
};

export default AdminManagement;
