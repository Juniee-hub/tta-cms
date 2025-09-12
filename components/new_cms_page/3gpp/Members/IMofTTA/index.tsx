'use client';

import Title from '@/components/ui/new-cms/Title';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useRef } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import LoadingDialog from '@/components/common/form/Loading';
import { ceil } from 'lodash';
import dayjs from 'dayjs';

export interface SearchType {
    searchValue: string;
}

export type SearchCondition = {
    startDate: string | null;
    endDate: string | null;
    keyword: string;
};

const IMofTTA = () => {
    // NEW
    const path = usePathname();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    console.log('currentPage : ', currentPage);

    const pageSize = 10;
    const blockSize = 10;

    const router = useRouter();

    const submittedCondition = useRef<Partial<SearchCondition>>({});

    //Data Fetching
    const {
        data: responseData,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['imOfTta', currentPage, submittedCondition.current.keyword, submittedCondition.current.startDate, submittedCondition.current.endDate],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/individual-members`;
            console.log('목록 조회 API 실행');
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
        select: (data) => data.data.imList,
    });

    const trimmedDataList = responseData?.content.map((item) => ({
        id: item.rowNum,
        memberSeq: item.memberSeq,
        previewSrc: `${process.env.NEXT_PUBLIC_3GPP_FILE_URL}/${item.imageUrl}`,
        organizationName: item.name,
        href: item.linkUrl,
        visible: item.isUsed,
        registerDate: dayjs(item.createdDate).format('YYYY-MM-DD HH:mm:ss'),
        order: 0,
    }));

    const onSubmit = async (data: SearchCondition) => {
        const formattedData = {
            ...data,
            startDate: data.startDate ? dayjs(data.startDate).format('YYYY-MM-DD') : null,
            endDate: data.endDate ? dayjs(data.endDate).format('YYYY-MM-DD') : null,
        };
        submittedCondition.current = { ...formattedData };
        await refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>3GPP Members</Title>
            <SearchSection onSubmit={onSubmit} {...submittedCondition.current} />
            <TableSection key={currentPage} totalCount={responseData.totalElements} listData={trimmedDataList} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(responseData.totalElements / pageSize)} />
        </>
    );
};

export default IMofTTA;
