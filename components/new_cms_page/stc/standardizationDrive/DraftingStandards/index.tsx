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

const TITLE = `표준초안작성`;

const DraftingStandards = () => {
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

            const response = axios.post(`${process.env.NEXT_PUBLIC_STC_API_URL}/standard/prepare-draft/list/excel`, {
                pageSize,
                currentPage,
                search,
                data: searchState.searchValue
            })
            return (await response).data;
        }
    })

    // 초안작성완료
    const { mutateAsync: completeDraft } = useMutation({
        mutationFn: async (data: {
            list: any[]
        }) => {
            const response = axios.post(`${process.env.NEXT_PUBLIC_STC_API_URL}/standard/prepare-draft/choan/update`, data)
            return (await response).data;
        }
    })

    // 운영위심의
    const { mutateAsync: considerDraft } = useMutation({
        mutationFn: async (data: {
            list: any[]
        }) => {
            const response = axios.post(`${process.env.NEXT_PUBLIC_STC_API_URL}/standard/prepare-draft/choan/update`, data)
            return (await response).data;
        }
    })


    const onDownloadExcel = () => {
        downloadExcel();
    }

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
        refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/draftingStandards?page=${pageNumber}`);
    };

    const {
        data: standardPrepareDraftApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard-prepare-draft-list', currentPage],
        queryFn: async () => {
            let search: undefined | string = undefined;
            if (searchState.cate !== '전체' && searchState.cate !== '선택') {
                search = DROPDOWN_ITEMS.findIndex((item) => item === searchState.cate) * 10 + ''
            }

            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/prepare-draft/list`;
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
            id: item.rn.toString(),
        })),
    });


    const onConsiderDraft = async () => {
        const mockData = standardPrepareDraftApiResponse ?? [];
        const list = mockData.filter((item) => selectedRows.includes(item.id)).map((item) => ({
            "taskNo": item.taskNo,
            "choanNo": item.choanNo,
            "choanDealingCode": "94" //고정값으로 해주세요..
        }));

        try {
            await considerDraft({ list });
            refetch();
            alert('운영위심의 처리되었습니다.');
        } catch (error) {
            console.log(error);
        }
    }


    const onCompleteDraft = async () => {
        const mockData = standardPrepareDraftApiResponse ?? [];
        const list = mockData.filter((item) => selectedRows.includes(item.id)).map((item) => ({
            "taskNo": item.taskNo,
            "choanNo": item.choanNo,
            "choanDealingCode": "23" //고정값으로 해주세요..
        }));

        try {
            await completeDraft({ list });
            refetch();
            alert('초안작성완료 처리되었습니다.');
        } catch (error) {
            console.log(error);
        }
    }

    const ids = (standardPrepareDraftApiResponse ?? []).map((item) => item.id);

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection
                mockData={standardPrepareDraftApiResponse ?? []}
                ids={ids}
                selectedRows={selectedRows}
                onClickRowSelectButton={onClickRowSelectButton}
                onClickSelectAllButton={() => onClickSelectAllButton(ids)}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
                onDownloadExcel={onDownloadExcel}
                totalCount={tableData.totalCount}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                totalCount={Math.ceil(tableData.totalCount / pageSize)}
                selectedRows={selectedRows}
                ids={ids}
                completeDraft={onCompleteDraft}
                considerDraft={onConsiderDraft}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
            />
        </>
    );
};

export default DraftingStandards;
