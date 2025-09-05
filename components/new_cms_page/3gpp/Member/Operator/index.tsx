'use client';

import { useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { ceil } from 'lodash';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    type: string;
    searchValue: string;
}
export type SearchCondition = {
    adminType: string; // 관리자 유형
    keyword: string; // 검색어
};

const MemberOperator = () => {
    //NEW
    const path = usePathname();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;

    const pageSize = 10;
    const blockSize = 10;

    const router = useRouter();
    // Search Condition
    const submittedCondition = useRef<Partial<SearchCondition>>({});

    // Data Fetching
    const {
        data: operatorApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['operators', currentPage], // TODO : 검색 조건 추가
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/members/admin`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage - 1,
                    size: pageSize,
                    // TODO : 검색 조건 추가
                },
            });

            return response.data.data.adminList;
        },
    });

    const operatorList = operatorApiResponse?.content.map((item: any) => ({
        id: item.rowNum,
        type: item.adminTypeNm,
        adminId: item.loginId,
        name: item.name,
        phone: item.phone,
        email: '이메일 삭제 예정',
        state: '사용중 삭제 예정',
    }));

    //OLD
    const [searchState, setSearchState] = useState<SearchType>({
        type: '전체',
        searchValue: '',
    });
    // const [startDate, setStartDate] = useState<Date | null>(null);
    // const [endDate, setEndDate] = useState<Date | null>(null);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true}></LoadingDialog>;

    return (
        <>
            <Title>3GPP 회원 관리</Title>
            <SearchSection
                searchState={searchState}
                onSearchChange={handleSearchChange}
                // onStartDateChange={setStartDate} onEndDateChange={setEndDate}
                onSubmit={onSubmit}
                {...submittedCondition.current}
            />
            <TableSection totalCount={10} listData={operatorList} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(operatorApiResponse.totalElements / pageSize)} />
        </>
    );
};

export default MemberOperator;
