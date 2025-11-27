'use client';

import { useMemo } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import { useAffiliationChangeRequestListQuery } from './api';

export interface SearchType {
    status: string; // 상태
    memberType: string; // 회원구분
    keyword: string; // 검색 키워드 타입 (이름, 소속, 직급, ID)
    searchValue: string; // 검색어
}

const AffiliationChangeRequest = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const path = usePathname();

    // URL 쿼리 파라미터에서 검색 상태 읽기
    const statusParam = searchParams?.get('status') || '';
    const memberTypeParam = searchParams?.get('memberType') || '';
    const keywordParam = searchParams?.get('keyword') || '';
    const searchValueParam = searchParams?.get('searchValue') || '';

    const searchState = useMemo<SearchType>(() => ({
        status: statusParam,
        memberType: memberTypeParam,
        keyword: keywordParam,
        searchValue: searchValueParam,
    }), [statusParam, memberTypeParam, keywordParam, searchValueParam]);

    const currentPage = Number(searchParams?.get('page')) || 1;

    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams?.toString());
        params.set('page', pageNumber.toString());
        const queryString = params.toString();
        router.push(queryString ? `${path}?${queryString}` : path);
    };

    // API 파라미터 구성
    const apiParams = useMemo(() => {
        const params: any = {
            page: currentPage - 1, // 0-based 페이지
            size: 10,
            sort: 'string',
        };

        // 상태
        if (searchState.status && searchState.status !== '전체') {
            // '승인대기' -> '0', '승인' -> '1', '미승인' -> '2', '반려' -> '3' 등으로 매핑
            const statusMap: { [key: string]: string } = {
                '승인대기': '0',
                '승인': '1',
                '미승인': '2',
                '반려': '3',
                '탈퇴': '4',
                '정지': '5',
            };
            params.status = statusMap[searchState.status] || searchState.status;
        }

        // 회원구분
        if (searchState.memberType && searchState.memberType !== '전체') {
            params.memberType = searchState.memberType;
        }

        // 검색어가 있을 경우
        if (searchState.searchValue) {
            switch (searchState.keyword) {
                case '이름':
                    params.name = searchState.searchValue;
                    break;
                case '소속':
                    params.departmentKor = searchState.searchValue;
                    break;
                case '직급':
                    params.jobPosition = searchState.searchValue;
                    break;
                case 'ID':
                    params.loginId = searchState.searchValue;
                    break;
                default:
                    // 전체인 경우 name으로 검색
                    params.name = searchState.searchValue;
                    break;
            }
        }

        return params;
    }, [currentPage, searchState]);

    // API 호출
    const { data, isLoading, isError } = useAffiliationChangeRequestListQuery(apiParams);

    const handleSearchSubmit = (newSearchState: SearchType) => {
        const params = new URLSearchParams(searchParams?.toString());
        params.set('page', '1');

        if (newSearchState.status && newSearchState.status !== '전체') {
            params.set('status', newSearchState.status);
        } else {
            params.delete('status');
        }

        if (newSearchState.memberType && newSearchState.memberType !== '전체') {
            params.set('memberType', newSearchState.memberType);
        } else {
            params.delete('memberType');
        }

        if (newSearchState.keyword && newSearchState.keyword !== '전체') {
            params.set('keyword', newSearchState.keyword);
        } else {
            params.delete('keyword');
        }

        if (newSearchState.searchValue) {
            params.set('searchValue', newSearchState.searchValue);
        } else {
            params.delete('searchValue');
        }

        const queryString = params.toString();
        router.push(queryString ? `${path}?${queryString}` : path);
    };

    const totalCount = data?.totalElements || 0;
    const totalPages = data?.totalPages || 0;
    const listData = data?.content || [];

    return (
        <>
            <Title>소속기관 변경 신청 관리</Title>
            <SearchSection searchState={searchState} onSubmit={handleSearchSubmit} />
            {isLoading ? (
                <div className="mt-6 text-center">로딩 중...</div>
            ) : isError ? (
                <div className="mt-6 text-center text-red-500">데이터를 불러오는 중 오류가 발생했습니다.</div>
            ) : (
                <>
                    <TableSection totalCount={totalCount} data={listData} />
                    <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={totalCount} totalPages={totalPages} />
                </>
            )}
        </>
    );
};

export default AffiliationChangeRequest;
