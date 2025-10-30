'use client';

import { useRef } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

export type SearchCondition = {
    adminType: string; // 관리자 유형
    keyword: string; // 검색어
};

const MemberOperator = () => {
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
        queryKey: ['operators', currentPage, submittedCondition.current.adminType, submittedCondition.current.keyword],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/members/admin`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage - 1,
                    size: pageSize,
                    ...(submittedCondition.current.adminType && { adminType: submittedCondition.current.adminType }),
                    ...(submittedCondition.current.keyword && { keyword: submittedCondition.current.keyword }),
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

    const onSubmit = async (data: SearchCondition) => {
        const formattedCondition = {
            ...data,
        };
        submittedCondition.current = { ...formattedCondition };
        const keywordQuery = submittedCondition.current.keyword ? `&keyword=${encodeURIComponent(submittedCondition.current.keyword)}` : "";
        const adminTypeQuery = submittedCondition.current.adminType ? `&adminType=${encodeURIComponent(submittedCondition.current.adminType)}` : "";
        const newUrl = `${path}?page=1${keywordQuery}${adminTypeQuery}`;

        router.push(newUrl);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true}></LoadingDialog>;

    return (
        <>
            <Title>3GPP 회원 관리</Title>
            <SearchSection onSubmit={onSubmit} {...submittedCondition.current} />
            <TableSection totalCount={operatorApiResponse?.totalElements} listData={operatorList} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={operatorApiResponse?.totalPages} />
        </>
    );
};

export default MemberOperator;
