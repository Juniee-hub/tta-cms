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
    yearDate?: Date;
    isOnlyMaintenance: boolean;
    finalClassification: string;
    size: number;
}


interface TableDataType {
    totalCount: number
}


const TITLE = `유지보수`;

const MaintenanceDefault = () => {
    const [pageSize, setPageSize] = useState<number>(10);
    const [searchState, setSearchState] = useState<SearchType>({
        standardClassification: `일반표준`,
        yearCate: `선택`,
        yearDate: undefined,
        isOnlyMaintenance: false,
        finalClassification: `최종표준만보기`,
        size: 10,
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
        setPageSize(searchState.size)
        refetch();
    };

    function onClickResetButton() {
        setSearchState({
            standardClassification: `일반표준`,
            yearCate: `선택`,
            yearDate: undefined,
            isOnlyMaintenance: false,
            finalClassification: `최종표준만보기`,
            size: 100
        });
    }

    const onPageChange = (pageNumber: number) => {
        router.push(`/apps/STC/standardizationDrive/maintenanceDefault?page=${pageNumber}`);
    };

    const {
        data: standardMaintenanceTargetApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard-maintenance-target-list', currentPage, pageSize],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/maintenance/target/list`;
            const response = await axios.post(apiUrl, {
                pageSize: pageSize,
                currentPage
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

    const ids = (standardMaintenanceTargetApiResponse ?? []).map((item) => item.pk);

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
                mockData={standardMaintenanceTargetApiResponse ?? []}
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
                renderCount={10}
                totalCount={Math.ceil(tableData.totalCount / pageSize)}
            />
        </>
    );
};

export default MaintenanceDefault;
