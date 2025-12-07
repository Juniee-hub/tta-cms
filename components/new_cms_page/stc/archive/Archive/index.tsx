'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    searchValue: string;
}

interface TableDataType {
    totalCount: number
}

const TITLE = `아카이브`;

const Archive = () => {
    let pageSize = 10;

    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: ``,
    });

    const [appliedSearchParamsState, setAppliedSearchParamsState] = useState<string>('')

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
        if (!searchState.searchValue.trim()) {
            setAppliedSearchParamsState('');
            router.push(`/apps/STC/archive?page=1`);
        } else {
            setAppliedSearchParamsState(searchState.searchValue.trim());
            router.push(`/apps/STC/archive?page=1`);
        }
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/apps/STC/archive?page=${pageNumber}`);
    };


    const {
        data: archiveList,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['archive', 'list', currentPage, appliedSearchParamsState],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/archive/list`;
            const requestBody: any = {
                pageSize,
                currentPage,
            };

            // 검색어가 있으면 검색 파라미터 추가 (제목 검색)
            if (appliedSearchParamsState && appliedSearchParamsState.trim()) {
                requestBody.search = 10;
                requestBody.data = appliedSearchParamsState;
            }

            const response = await axios.post(apiUrl, requestBody);


            setTableData({
                totalCount: response.data.body.totalCnt
            })

            return response.data;
        },
        select: (data) => data.body.list.map((item,) => ({
            ...item,
            id: item.pk
        })),
    });

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection mockData={archiveList ?? []} totalCount={tableData.totalCount} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={pageSize} totalCount={Math.ceil(tableData.totalCount / pageSize)} />
        </>
    );
};

export default Archive;
