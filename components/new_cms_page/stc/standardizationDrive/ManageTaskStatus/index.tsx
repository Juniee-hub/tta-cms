'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection, { DROPDOWN_ITEMS } from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useMutation, useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    cate: string;
    searchValue: string;
}

interface TableDataType {
    totalCount: number
}

const TITLE = `과제추진현황관리`;

const ManageTaskStatus = () => {
    const pageSize = 10;

    const [searchState, setSearchState] = useState<SearchType>({
        cate: `선택`,
        searchValue: ``,
    });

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

    const { mutateAsync: downloadExcel } = useMutation({
        mutationFn: async () => {
            let search: undefined | string = undefined;
            if (searchState.cate !== '전체' && searchState.cate !== '선택') {
                search = DROPDOWN_ITEMS.findIndex((item) => item === searchState.cate) * 10 + ''
            }

            const response = axios.post(`${process.env.NEXT_PUBLIC_STC_API_URL}/standard/task-progress/list/excel`, {
                pageSize,
                currentPage,
                search,
                data: searchState.searchValue
            })
            return (await response).data;
        }
    })

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
        refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/manageTaskStatus?page=${pageNumber}`);
    };

    function onMoveDetail() {
        router.push('/stc/standardizationDrive/manageTaskStatus/detail');
    }

    const {
        data: standardTaskProgressdApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard', 'task-progress', 'list', currentPage],
        queryFn: async () => {
            let search: undefined | string = undefined;
            if (searchState.cate !== '전체' && searchState.cate !== '선택') {
                search = DROPDOWN_ITEMS.findIndex((item) => item === searchState.cate) * 10 + ''
            }

            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/task-progress/list`;
            const response = await axios.post(apiUrl, {
                pageSize,
                currentPage,
                search,
                data: searchState.searchValue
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
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection
                mockData={standardTaskProgressdApiResponse ?? []}
                onDownloadExcel={downloadExcel}
                totalCount={tableData.totalCount}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                totalCount={Math.ceil(tableData.totalCount / pageSize)}
            />
        </>
    );
};

export default ManageTaskStatus;
