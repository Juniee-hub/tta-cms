'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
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
    const [searchState, setSearchState] = useState<SearchType>({
        status: '',
        memberType: '',
        keyword: '',
        searchValue: '',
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

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.AFFILIATION_CHANGE_REQUEST}?page=${pageNumber}`);
    };

    // API 파라미터 구성
    const buildApiParams = () => {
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
    };

    // API 호출
    const { data, isLoading, isError } = useAffiliationChangeRequestListQuery(buildApiParams());

    const onSubmit = () => {
        // 검색 시 첫 페이지로 이동
        router.push(`${ISO.AFFILIATION_CHANGE_REQUEST}?page=1`);
    };

    const totalCount = data?.totalElements || 0;
    const totalPages = data?.totalPages || 0;
    const listData = data?.content || [];

    return (
        <>
            <Title>소속기관 변경 신청 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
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
