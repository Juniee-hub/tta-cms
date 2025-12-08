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
import { useAcceptanceAssignmentProposalsUpdateMutate } from '../useStandardQueries';

export interface SearchType {
    searchValue: string;
    cate: string
}

interface TableDataType {
    totalCount: number
}

const TITLE = `과제제안접수처리`;

const AcceptanceAssignmentProposals = () => {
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

    const {
        data: standardSubmitProposalApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard', 'submit-proposal', 'list', currentPage],
        queryFn: async () => {
            let search: undefined | string = undefined;
            if (searchState.cate !== '전체' && searchState.cate !== '선택') {
                search = DROPDOWN_ITEMS.findIndex((item) => item === searchState.cate) * 10 + ''
            }

            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/submit-proposal/list`;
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


    const {
        mutateAsync: downlaodExcel
    } = useMutation({
        mutationFn: async () => {
            let search: undefined | string = undefined;
            if (searchState.cate !== '전체' && searchState.cate !== '선택') {
                search = DROPDOWN_ITEMS.findIndex((item) => item === searchState.cate) * 10 + ''
            }

            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/submit-proposal/list/excel`;
            const response = await axios.post(apiUrl, {
                pageSize,
                currentPage,
                search,
                data: searchState.searchValue
            });

            return response.data;
        },
    });

    const { mutateAsync: updateProposalDetail } = useAcceptanceAssignmentProposalsUpdateMutate();


    const onClickSelectAllButton = (ids: string[]) => {
        setSelectedRows(ids);
    };
    const onClickUnSelectAllButton = () => {
        setSelectedRows([]);
    };
    const onClickRowSelectButton = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };


    const onResetTable = () => {
        setSearchState({
            cate: `선택`,
            searchValue: ``,
        })

        refetch();
    }

    const onSubmit = () => {
        refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/apps/STC/standardizationDrive/acceptanceAssignmentProposals?page=${pageNumber}`);
    };

    const onDelete = async () => {
        const list = (standardSubmitProposalApiResponse ?? []).filter((item) => selectedRows.includes(item.pk)).map((item) => ({
            "actMode": "delete",
            "proposeNo": item.proposeNo,
            "primarykeyField": item.pk,
            "dealingName": item.dealingName,
            "chuchuDate": item.chuchuDate,
            "content": item.content,
            "etcMemo": item.etcMemo,
            "fileName": item.fileName,
            "dealingCode": item.dealingCode,
            "userName": item.entryName,
        }))

        await Promise.all(list.map((item) => updateProposalDetail(item)).catch((error) => {
            window.alert('처리 중 오류가 발생했습니다.');
            console.error(error);
            return Promise.reject(error);
        }));

    }

    const ids = (standardSubmitProposalApiResponse ?? []).map((item) => item.pk);


    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection
                mockData={standardSubmitProposalApiResponse ?? []}
                ids={ids}
                selectedRows={selectedRows}
                onClickRowSelectButton={onClickRowSelectButton}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
                onDownloadExcel={downlaodExcel}
                onReset={onResetTable}
                totalCount={tableData.totalCount}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                totalCount={Math.ceil(tableData.totalCount / pageSize)}
                selectedRows={selectedRows}
                ids={ids}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
                onDelete={onDelete}
            />
        </>
    );
};

export default AcceptanceAssignmentProposals;
