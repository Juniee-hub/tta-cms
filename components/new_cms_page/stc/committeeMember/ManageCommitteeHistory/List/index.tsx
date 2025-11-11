'use client';
import Title from '@/components/ui/new-cms/Title';
import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import TableSection from './TableSection';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import axios from '@/lib/axios';
import { useState } from 'react';
import LoadingDialog from '@/components/common/form/Loading';

interface TableDataType {
    totalCount: number
}

export default function ManageCommitteeHistoryList() {
    const pageSize = 10;
    const TITLE = `위원회 조직 이력 관리`;

    const [tableData, setTableData] = useState<TableDataType>({
        totalCount: 10,
    })

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const commitCode = searchParams.get('commitCode')
    const korName = searchParams.get('korName')
    const engName = searchParams.get('engName')
    const activeSdate = searchParams.get('activeSdate')
    const activeEdate = searchParams.get('commitCode')


    const {
        data: committeeSearchList,
        isLoading,
    } = useQuery({
        queryKey: ['committee', 'search', 'list', currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/submit-proposal/list`;
            const response = await axios.post(apiUrl, {
                pageSize,
                commitCode,
                korName,
                engName,
                activeSdate,
                activeEdate
            });


            setTableData({
                totalCount: response.data.body.totalCnt
            })
            return response.data;
        },
        select: (data) => data.body.list.map((item) => ({
            ...item,
            id: item.pk
        })),
    });

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <TableSection totalCount={tableData.totalCount} data={committeeSearchList ?? []} />
        </PageContentInnerContainer>
    );
}
