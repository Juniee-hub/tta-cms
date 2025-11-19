'use client';
import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useMutation, useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    name: string;
    businessParticipantName: string;
    orgCodeCate: string;
    orgCodeSearchValue: string;
    team: string;
    orgPosition: string;
    userClassification: string;
    career: string;
    memberType: string;
    variationClassification: string;
    extension: string;
    phone: string;
    email: string;
    activityPeriodStart?: Date;
    activityPeriodEnd?: Date;
}


interface TableDataType {
    totalCount: number
}

const TITLE = `개인이력관리`;

const ManagePersonalHistory = () => {
    let pageSize = 10;
    const searchParams = useSearchParams();
    const router = useRouter();
    const initialSearchState = {
        name: ``,
        businessParticipantName: ``,
        orgCodeCate: ``,
        orgCodeSearchValue: ``,
        team: ``,
        orgPosition: ``,
        userClassification: ``,
        career: ``,
        memberType: ``,
        variationClassification: ``,
        extension: ``,
        phone: ``,
        email: ``,
        activityPeriodStart: undefined,
        activityPeriodEnd: undefined,
    };
    const [searchState, setSearchState] = useState<SearchType>(initialSearchState);
    const [tableData, setTableData] = useState<TableDataType>({
        totalCount: 10,
    })

    const onSearchChange = (key: keyof SearchType, value: any) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const currentPage = Number(searchParams?.get('page')) || 1;

    function onResetSearchState() {
        setSearchState(initialSearchState);
    }

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/managePersonalHistory?page=${pageNumber}`);
    };

    const {
        data: peronalHistoryList,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['committee', 'personal-history', 'list', currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/committee/personal-history/list`;
            const response = await axios.post(apiUrl, {
                pageSize,
                currentPage,
            });


            setTableData({
                totalCount: response.data.body.totalCnt
            })
            return response.data;
        },
        select: (data) => data.body.list.map((item,) => ({
            ...item,
            linkText: {
                link:
                    `/stc/managePersonalHistory/detail`,
                data: item.name,
                param: { peCode: item.peCode }
            },
            id: item.pk
        })),
    });


    const { mutateAsync: onDownloadExcel } = useMutation({
        mutationFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/committee/personal-history/list/excel`;
            const response = await axios.post(apiUrl, {
                pageSize,
                currentPage,
            });

            return response.data;
        }
    })

    if (isLoading) return <LoadingDialog isLoading={true} />;


    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} onReset={onResetSearchState} />
            <TableSection mockData={peronalHistoryList ?? []} totalCount={tableData?.totalCount} onDownloadExcel={onDownloadExcel} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={pageSize} totalCount={Math.ceil(tableData.totalCount / pageSize)} />
        </>
    );
};

export default ManagePersonalHistory;
