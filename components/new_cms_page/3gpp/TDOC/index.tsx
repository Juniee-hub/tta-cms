'use client';

import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { useMemo } from 'react';
import LoadingDialog from '@/components/common/form/Loading';

const TDOC = () => {
    const { data: keywordApiResponse, isLoading } = useQuery({
        queryKey: ['tdoc-keywords'],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/tdoc-search-keywords`;
            const response = await axios(apiUrl);

            return response.data;
        },
        select: (data) => data.data.keywordList,
    });

    const keywordList = useMemo(
        () =>
            keywordApiResponse?.map((keyword) => ({
                id: keyword.rowNum,
                keywordId: keyword.keywordId,
                displayOrder: keyword.displayOrder,
                title: keyword.title,
                isUsed: keyword.isUsed,
                useState: keyword.isUsed === 'Y' ? '사용' : '미사용',
            })),
        [keywordApiResponse]
    );
    console.log('keywordList', keywordList);
    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>TDOC Search 키워드</Title>
            <TableSection listData={keywordList} />
        </>
    );
};

export default TDOC;
