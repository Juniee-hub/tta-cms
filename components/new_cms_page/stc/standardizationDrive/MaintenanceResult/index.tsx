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
    standardClassification: string;
    yearCate: string;
    org: string;
    keywordCate: string;
    keywordValue: string;
}

interface TableDataType {
    totalCount: number
}

const TITLE = `유지보수 결과`;

const MaintenanceResult = () => {
    const pageSize = 10;

    const [searchState, setSearchState] = useState<SearchType>({
        standardClassification: `일반표준`,
        yearCate: `선택`,
        org: `전체`,
        keywordCate: `표준명`,
        keywordValue: ``,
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

    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();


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

    function onClickResetButton() {
        setSearchState({
            standardClassification: `일반표준`,
            yearCate: `선택`,
            org: `전체`,
            keywordCate: `표준명`,
            keywordValue: ``,
        });
    }

    const onPageChange = (pageNumber: number) => {
        router.push(`/apps/STC/standardizationDrive/maintenanceResult?page=${pageNumber}`);
    };

    const {
        data: standardMaintenanceResultApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard-maintenance-result-list', currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/maintenance/result/list`;
            const response = await axios.post(apiUrl, {
                pageSize,
                currentPage,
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

    const ids = (standardMaintenanceResultApiResponse ?? []).map((item) => item.pk);

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection
                totalNum={tableData.totalCount}
                searchState={searchState}
                onSearchChange={onSearchChange}
                onSubmit={onSubmit}
                onReset={onClickResetButton}
            />
            <TableSection
                mockData={standardMaintenanceResultApiResponse ?? []}
                ids={ids}
                selectedRows={selectedRows}
                onClickRowSelectButton={onClickRowSelectButton}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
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
            />
        </>
    );
};

export default MaintenanceResult;
