'use client';

import { useMemo, useState } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISE } from '@/constants/routes';
import { useGetAdminList } from '../hooks/useMemberQueries';
import type { GetAdminListParams } from '../api/member';

export interface SearchType {
    searchValue: string;
    sortCount: '10개' | '20개' | '40개';
    sortType: '등록일시' | '관리자아이디';
    sortOption: '내림차순' | '오름차순';
    type: '전체' | '아이디' | '이름' | '이메일';
    adminRole: string;
    state: string;
}

const DEFAULT_SEARCH_STATE: SearchType = {
    searchValue: '',
    sortCount: '10개',
    sortType: '등록일시',
    sortOption: '내림차순',
    type: '전체',
    adminRole: '역할',
    state: '상태',
};

const SORT_COUNT_MAP: Record<SearchType['sortCount'], number> = {
    '10개': 10,
    '20개': 20,
    '40개': 40,
};

const SORT_COLUMN_MAP: Record<SearchType['sortType'], string> = {
    '등록일시': 'REG_DD',
    '관리자아이디': 'LOGIN_ID',
};

const SORT_ORDER_MAP: Record<SearchType['sortOption'], 'ASC' | 'DESC'> = {
    '내림차순': 'DESC',
    '오름차순': 'ASC',
};

const SEARCH_CODE_MAP: Record<SearchType['type'], string | undefined> = {
    '전체': undefined,
    '아이디': '01',
    '이름': '02',
    '이메일': '03',
};

const SEARCH_KEYWORD_MAP: Record<SearchType['type'], string | undefined> = {
    '전체': undefined,
    '아이디': 'LOGIN_ID',
    '이름': 'NM',
    '이메일': 'EML',
};

const AdminManagement = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const currentPage = Number(searchParams?.get('page')) || 1;

    const [searchState, setSearchState] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });
    const [appliedSearchState, setAppliedSearchState] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });

    const pageSize = SORT_COUNT_MAP[appliedSearchState.sortCount];

    // API 파라미터 구성
    const apiParams = useMemo(() => {
        const params: GetAdminListParams = {
            page: currentPage - 1,
            size: pageSize,
            sortColumn: SORT_COLUMN_MAP[appliedSearchState.sortType] ?? 'REG_DD',
            sortOrder: SORT_ORDER_MAP[appliedSearchState.sortOption],
        };

        const trimmedSearchValue = appliedSearchState.searchValue.trim();
        if (trimmedSearchValue) {
            params.searchValue = trimmedSearchValue;

            const searchCode = SEARCH_CODE_MAP[appliedSearchState.type];
            const searchKeyword = SEARCH_KEYWORD_MAP[appliedSearchState.type];

            if (searchCode) {
                params.searchCode = searchCode;
            }

            if (searchKeyword) {
                params.searchKeyword = searchKeyword;
            }
        }

        return params;
    }, [currentPage, pageSize, appliedSearchState]);

    // 관리자 목록 조회
    const { data: adminListData, isLoading } = useGetAdminList(apiParams);

    const handleSearchChange = <K extends keyof SearchType>(key: K, value: SearchType[K]) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams();
        params.set('page', pageNumber.toString());
        router.push(`${pathname}?${params.toString()}`);
    };

    const onSubmit = () => {
        setAppliedSearchState({ ...searchState });

        const params = new URLSearchParams();
        params.set('page', '1');
        router.push(`${pathname}?${params.toString()}`);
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
