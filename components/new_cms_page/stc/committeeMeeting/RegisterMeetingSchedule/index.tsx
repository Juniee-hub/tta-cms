'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection, { CATE_DROPDOWN_ITEMS } from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    org: string;
    size: string;
    cate: string;
    searchValue: string;
}

interface SearchParamsStateType {
    pageSize: number
    search?: string
    data?: string
    commitCode?: string
}

interface TableDataType {
    totalCount: number
}

const TITLE = `회의일정`;

const RegisterMeetingSchedule = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        org: `선택`,
        size: `10`,
        cate: `회의번호`,
        searchValue: ``,
    });

    const [searchParamsState, setSearchParamsState] = useState<SearchParamsStateType>({
        pageSize: 10,
    })

    const [tableData, setTableData] = useState<TableDataType>({
        totalCount: 10,
    });

    const onSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
        const search = CATE_DROPDOWN_ITEMS.find((item) => item.label === searchState.cate);

        setSearchParamsState({
            pageSize: Number(searchState.size),
            search: search?.value,
            data: searchState.searchValue
        })

        refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/committeeMeeting/registerMeetingSchedule?page=${pageNumber}`);
    };


    // table api 호출
    const {
        data: mettingList,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard', 'meeting', 'list', { ...searchParamsState }],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/meeting/list`;
            const response = await axios.post(apiUrl, {
                currentPage,
                ...searchParamsState
            });


            setTableData({
                totalCount: response.data.body.totalCnt
            })

            return response.data;
        },
        select: (data) => data.body.list.map((item) => ({
            ...item,
            period: `${item.meetingSdate}~${item.meetingEdate}`,
            id: item.rn
        })),
    });


    if (isLoading) return <LoadingDialog isLoading={true} />;


    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection mockData={mettingList ?? []} totalCount={tableData?.totalCount} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={searchParamsState.pageSize} totalCount={Math.ceil(tableData.totalCount / searchParamsState.pageSize)} />
        </>
    );
};

export default RegisterMeetingSchedule;
