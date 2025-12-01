'use client';

import { useMemo, useState, useEffect } from 'react';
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
    adminRole: '전체' | '최고 관리자' | '일반 관리자' | '기본 관리자' | '테스트 역할' | '게시판 관리자';
    state: '전체' | '활성' | '비활성';
}

const DEFAULT_SEARCH_STATE: SearchType = {
    searchValue: '',
    sortCount: '10개',
    sortType: '등록일시',
    sortOption: '내림차순',
    type: '전체',
    adminRole: '전체',
    state: '전체',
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

    // URL 파라미터에서 검색 조건 읽기
    const urlSearchState = useMemo<SearchType>(() => {
        return {
            searchValue: searchParams?.get('searchValue') || '',
            sortCount: (searchParams?.get('sortCount') as SearchType['sortCount']) || '10개',
            sortType: (searchParams?.get('sortType') as SearchType['sortType']) || '등록일시',
            sortOption: (searchParams?.get('sortOption') as SearchType['sortOption']) || '내림차순',
            type: (searchParams?.get('type') as SearchType['type']) || '전체',
            adminRole: (searchParams?.get('adminRole') as SearchType['adminRole']) || '전체',
            state: (searchParams?.get('state') as SearchType['state']) || '전체',
        };
    }, [searchParams]);

    const currentPage = Number(searchParams?.get('page')) || 1;

    const [searchState, setSearchState] = useState<SearchType>(urlSearchState);
    const [appliedSearchState, setAppliedSearchState] = useState<SearchType>(urlSearchState);

    // URL 파라미터가 변경될 때 검색 상태 업데이트
    useEffect(() => {
        setSearchState(urlSearchState);
        setAppliedSearchState(urlSearchState);
    }, [urlSearchState]);

    const pageSize = SORT_COUNT_MAP[appliedSearchState.sortCount];

    // API 파라미터 구성 (expert 페이지와 동일한 방식)
    const apiParams = useMemo(() => {
        const params: GetAdminListParams = {
            page: currentPage - 1,
            size: pageSize,
            sortColumn: SORT_COLUMN_MAP[appliedSearchState.sortType] ?? 'REG_DD',
            sortOrder: SORT_ORDER_MAP[appliedSearchState.sortOption],
        };

        // 검색어가 있을 때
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

        // adminRole 필터 추가 (전체가 아닐 때만)
        if (appliedSearchState.adminRole && appliedSearchState.adminRole !== '전체') {
            params.adminRole = appliedSearchState.adminRole;
        }

        // state 필터 추가 (전체가 아닐 때만)
        if (appliedSearchState.state && appliedSearchState.state !== '전체') {
            params.state = appliedSearchState.state;
        }

        console.log('🔍 [AdminManagement] API 파라미터:', params);
        console.log('🔍 적용된 검색 상태:', appliedSearchState);

        return params;
    }, [currentPage, pageSize, appliedSearchState]);

    // 관리자 목록 조회
    const { data: adminListData, isLoading } = useGetAdminList(apiParams);

    const handleSearchChange = <K extends keyof SearchType>(key: K, value: SearchType[K]) => {
        const newSearchState = {
            ...searchState,
            [key]: value,
        };
        setSearchState(newSearchState);

        // 정렬 필터는 즉시 적용
        const sortFields: (keyof SearchType)[] = ['sortCount', 'sortType', 'sortOption'];
        if (sortFields.includes(key)) {
            // 정렬 필터 변경 시 즉시 URL 업데이트
            // appliedSearchState는 URL 파라미터 변경 후 useEffect에서 자동 업데이트됨
            const params = new URLSearchParams();
            params.set('page', '1'); // 정렬 변경 시 첫 페이지로

            // 새로운 검색 상태로 URL 파라미터 설정 (모든 필터 조건 유지)
            if (newSearchState.searchValue) params.set('searchValue', newSearchState.searchValue);
            if (newSearchState.sortCount) params.set('sortCount', newSearchState.sortCount);
            if (newSearchState.sortType) params.set('sortType', newSearchState.sortType);
            if (newSearchState.sortOption) params.set('sortOption', newSearchState.sortOption);
            if (newSearchState.type && newSearchState.type !== '전체') params.set('type', newSearchState.type);
            if (newSearchState.adminRole && newSearchState.adminRole !== '전체') params.set('adminRole', newSearchState.adminRole);
            if (newSearchState.state && newSearchState.state !== '전체') params.set('state', newSearchState.state);

            router.push(`${pathname}?${params.toString()}`);
            // appliedSearchState는 URL 변경 후 useEffect에서 자동으로 업데이트됨
        }
    };

    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams();
        params.set('page', pageNumber.toString());

        // 검색 조건 유지
        if (appliedSearchState.searchValue) params.set('searchValue', appliedSearchState.searchValue);
        if (appliedSearchState.sortCount) params.set('sortCount', appliedSearchState.sortCount);
        if (appliedSearchState.sortType) params.set('sortType', appliedSearchState.sortType);
        if (appliedSearchState.sortOption) params.set('sortOption', appliedSearchState.sortOption);
        if (appliedSearchState.type && appliedSearchState.type !== '전체') params.set('type', appliedSearchState.type);
        if (appliedSearchState.adminRole && appliedSearchState.adminRole !== '전체') params.set('adminRole', appliedSearchState.adminRole);
        if (appliedSearchState.state && appliedSearchState.state !== '전체') params.set('state', appliedSearchState.state);

        router.push(`${pathname}?${params.toString()}`);
    };

    const onSubmit = () => {
        console.log('🔍 검색 실행:', searchState);

        // 검색 시 첫 페이지로 이동하고 검색 조건을 URL에 저장
        const params = new URLSearchParams();
        params.set('page', '1');

        // 검색 조건을 URL 파라미터에 저장
        if (searchState.searchValue) params.set('searchValue', searchState.searchValue);
        if (searchState.sortCount) params.set('sortCount', searchState.sortCount);
        if (searchState.sortType) params.set('sortType', searchState.sortType);
        if (searchState.sortOption) params.set('sortOption', searchState.sortOption);
        if (searchState.type && searchState.type !== '전체') params.set('type', searchState.type);
        if (searchState.adminRole && searchState.adminRole !== '전체') params.set('adminRole', searchState.adminRole);
        if (searchState.state && searchState.state !== '전체') params.set('state', searchState.state);

        router.push(`${pathname}?${params.toString()}`);
        // URL 변경 후 useEffect에서 urlSearchState가 변경되면 appliedSearchState가 자동으로 업데이트됨
    };

    const totalCount = adminListData?.totalCount || 0;
    const totalPages = adminListData?.totalPages || 0;
    const admins = adminListData?.admins || [];

    console.log('📊 [AdminManagement] 데이터 상태:', {
        totalCount,
        totalPages,
        adminsLength: admins.length,
        currentPage,
        pageSize,
        appliedSearchState,
    });

    return (
        <>
            <Title>관리자 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection
                admins={admins}
                isLoading={isLoading}
                totalCount={totalCount}
                currentPage={currentPage}
                pageSize={pageSize}
            />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={pageSize} totalPages={totalPages} />
        </>
    );
};

export default AdminManagement;
