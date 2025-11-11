'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection, { DROPDOWN_ITEMS } from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    cate: string;
    searchValue: string;
}

interface SearchParams {
    search: undefined | string;
    data: undefined | string;
}

interface TableDataType {
    totalCount: number
}

const TITLE = `IPR 확약서`;

const WrittenCommitment = () => {
    const pageSize = 10;

    const [searchState, setSearchState] = useState<SearchType>({
        cate: `선택`,
        searchValue: ``,
    });

    const [searchParamsState, setSearchParamsState] = useState<SearchParams>({
        search: undefined,
        data: undefined,
    });

    const [tableData, setTableData] = useState<TableDataType>({
        totalCount: 10,
    })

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
        if (searchState.cate !== '전체' && searchState.cate !== '선택') {
            if (searchState.searchValue == '') {
                return;
            }

            let search: undefined | string = undefined;
            if (searchState.cate !== '전체' && searchState.cate !== '선택') {
                search = DROPDOWN_ITEMS.find((item) => item.label === searchState.cate)?.value ?? '';
            }

            setSearchParamsState({
                search: search,
                data: searchState.searchValue,
            })
        } else {
            setSearchParamsState({
                search: undefined,
                data: undefined,
            })
        }

        refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/iprProcessing/writtenCommitment?page=${pageNumber}`);
    };

    // table api 호출
    const {
        data: iprPromiseList,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard', 'ipr', 'promise', 'list', currentPage, searchParamsState.search, searchParamsState.data],
        queryFn: async () => {

            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/ipr/promise/list`;
            const response = await axios.post(apiUrl, {
                pageSize,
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
            id: item.rn
        })),
    });

    const ids = (iprPromiseList ?? []).map((item) => item.pk);

    if (isLoading) return <LoadingDialog isLoading={true} />;


    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection mockData={iprPromiseList ?? []} totalCount={tableData.totalCount} />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                totalCount={Math.ceil(tableData.totalCount / pageSize)}
            />
        </>
    );
};

export default WrittenCommitment;
