'use client';

import { useMemo, useRef } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import dayjs from 'dayjs';
import { ceil } from 'lodash';

export type SearchCondition = {
    keyword: string; // 검색어
    startDate: string; // 검색 시작일
    endDate: string; // 검색 종료일
};

const CommitteeMembers = () => {
    const path = usePathname();

    const pageSize = 10;
    const blockSize = 10;

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;

    const router = useRouter();

    // Search Condition
    const submittedCondition = useRef<Partial<SearchCondition>>({});

    // Data Fetching
    const {
        data: ffgMemberApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['ffg-members', currentPage, submittedCondition.current],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/members/ffg`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage - 1,
                    size: pageSize,
                    ...(submittedCondition.current.keyword && { keyword: submittedCondition.current.keyword }),
                    ...(submittedCondition.current.startDate && { startDate: submittedCondition.current.startDate }),
                    ...(submittedCondition.current.endDate && { endDate: submittedCondition.current.endDate }),
                },
            });

            return response.data;
        },
        select: (data) => data.data.memberList,
    });
    console.log('ffgMemberApiResponse', ffgMemberApiResponse);

    const ffgMemberList = useMemo(() => {
        return ffgMemberApiResponse?.content.map((member) => ({
            id: member.rowNum,
            memberId: member.memberId,
            name: member.korName,
            affiliation: member.comKorName,
            position: member.position,
            registerDate: dayjs(member.registerDay).format('YYYY-MM-DD HH:mm:ss'),
            remarks: member.notes,
        }));
    }, [ffgMemberApiResponse]);

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = async (data: SearchCondition) => {
        console.log('검색 시작');
        console.log('data: ', data);
        const formattedData = {
            ...data,
            startDate: data.startDate ? dayjs(data.startDate).format('YYYY-MM-DD') : '',
            endDate: data.endDate ? dayjs(data.endDate).format('YYYY-MM-DD') : '',
        };
        console.log('formattedData: ', formattedData);
        submittedCondition.current = { ...formattedData };
        await refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;
    return (
        <>
            <Title>TTA FFG</Title>
            <SearchSection onSubmit={onSubmit} {...submittedCondition.current} />
            <TableSection totalCount={ffgMemberApiResponse?.totalElements} listData={ffgMemberList} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(ffgMemberApiResponse.totalElements / pageSize)} />
        </>
    );
};

export default CommitteeMembers;
