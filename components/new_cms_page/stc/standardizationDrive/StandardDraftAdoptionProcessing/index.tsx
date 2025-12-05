'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection, { DROPDOWN_ITEMS } from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useMutation, useQuery } from '@tanstack/react-query';
import LoadingDialog from '@/components/common/form/Loading';
import axios from '@/lib/axios';

export interface SearchType {
    cate: string;
    searchValue: string;
}

interface TableDataType {
    totalCount: number
}

// 초안작성완료:23, 
// 초안작성중:21, 
// 의견수렴결과검토:28, 
// 표준안심의:30, 
// 운영위검토:93, 
// 운영위심의:94

export type ChoanUpdateStatusCode = 23 | 21 | 28 | 30 | 93 | 94;
interface ChoanUpdateList {
    "taskNo": string;
    "choanNo": string;
    "choanDealingCode": string;
}

const TITLE = `표준안채택처리`;

const StandardDraftAdoptionProcessing = () => {
    const pageSize = 10;

    const [searchState, setSearchState] = useState<SearchType>({
        cate: `선택`,
        searchValue: ``,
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

    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const { mutateAsync: downloadExcel } = useMutation({
        mutationFn: async () => {
            let search: undefined | string = undefined;
            if (searchState.cate !== '전체' && searchState.cate !== '선택') {
                search = DROPDOWN_ITEMS.findIndex((item) => item === searchState.cate) * 10 + ''
            }

            const response = axios.post(`${process.env.NEXT_PUBLIC_STC_API_URL}/standard/adopt-draft/list/excel`, {
                pageSize,
                currentPage,
                search,
                data: searchState.searchValue
            })
            return (await response).data;
        }
    })

    const { mutate: updateChoanStatus } = useMutation({
        mutationFn: async (data: {
            list: ChoanUpdateList[]
        }) => {
            const response = axios.post(`${process.env.NEXT_PUBLIC_STC_API_URL}/standard/prepare-draft/choan/update`, data)
            return (await response).data;
        }
    })

    const onClickSelectAllButton = (ids: string[]) => {
        setSelectedRows(ids);
    };

    const onClickUnSelectAllButton = () => {
        setSelectedRows([]);
    };

    const onClickRowSelectButton = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
        refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/standardDraftAdoptionProcessing?page=${pageNumber}`);
    };

    const choanUpdate = async (code: ChoanUpdateStatusCode) => {
        const list = standardAdoptDraftApiResponse.filter((item) => selectedRows.includes(item.pk));
        updateChoanStatus({
            list: list.map((item) => ({
                taskNo: item.taskNo,
                choanNo: item.choanNo,
                choanDealingCode: code
            }))
        })
    }

    const {
        data: standardAdoptDraftApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard-adopt-draft-list', currentPage],
        queryFn: async () => {
            let search: undefined | string = undefined;
            if (searchState.cate !== '전체' && searchState.cate !== '선택') {
                search = DROPDOWN_ITEMS.findIndex((item) => item === searchState.cate) * 10 + ''
            }

            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/adopt-draft/list`;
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
            ideaPeriod: item.ideaSdate + ' ~ ' + item.ideaEdate,
            id: item.pk
        })),
    });

    const ids = (standardAdoptDraftApiResponse ?? []).map((item) => item.pk);

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection
                mockData={standardAdoptDraftApiResponse ?? []}
                ids={ids}
                selectedRows={selectedRows}
                onClickRowSelectButton={onClickRowSelectButton}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
                onExcelDownload={downloadExcel}
                totalCount={tableData.totalCount}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                totalCount={Math.ceil(tableData.totalCount / pageSize)}
                selectedRows={selectedRows}
                ids={ids}
                onClickChoanUpdate={choanUpdate}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
            />
        </>
    );
};

export default StandardDraftAdoptionProcessing;
