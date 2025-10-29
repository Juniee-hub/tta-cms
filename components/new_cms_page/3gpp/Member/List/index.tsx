'use client';

import { useRef } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import dayjs from 'dayjs';
import LoadingDialog from '@/components/common/form/Loading';

export type SearchCondition = {
    status: string; // 회원 상태
    keyword: string; // 검색어
};

const MemberList = () => {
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
        data: memberApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['members', currentPage, submittedCondition.current.status, submittedCondition.current.keyword],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/members`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage - 1,
                    size: pageSize,
                    ...(submittedCondition.current.status && { status: submittedCondition.current.status }),
                    ...(submittedCondition.current.keyword && { keyword: submittedCondition.current.keyword }),
                },
            });

            return response.data.data.memberList;
        },
    });

    const memberList = memberApiResponse?.content.map((item: any) => ({
        id: item.rowNum,
        memberId: item.memberId,
        adminId: item.userId,
        name: item.korName,
        email: item.email,
        affiliation: item.comKorName,
        department: item.dept,
        position: item.position,
        lastLoginDate: dayjs(item.lastLoginDate).format('YYYY-MM-DD HH:mm:ss'),
        historyCheck: item.histCheckDate,
        // BusinessRegistrationNumber: item.
        // phone: item.phone,
        status: item.status,
        statusNm: item.statusNm,
    }));

    const onSubmit = async (data: SearchCondition) => {
        submittedCondition.current = { ...data };
        const keywordQuery = submittedCondition.current.keyword ? `&keyword=${encodeURIComponent(submittedCondition.current.keyword)}` : "";
        const statusQuery = submittedCondition.current.status ? `&status=${encodeURIComponent(submittedCondition.current.status)}` : "";
        const newUrl = `${path}?page=1${keywordQuery}${statusQuery}`;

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
            <TableSection totalCount={memberApiResponse?.totalElements} listData={memberList} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={memberApiResponse?.totalPages} />
        </>
    );
};

export default MemberList;
