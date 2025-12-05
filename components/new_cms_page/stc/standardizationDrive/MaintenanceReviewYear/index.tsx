'use client';

import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import LoadingDialog from '@/components/common/form/Loading';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';

export interface SearchType {
    year: string;
}

interface TableDataType {
    totalCount: number
}

const TITLE = `유지보수 검토년도`;

const MaintenanceReviewYear = () => {
    const pageSize = 10;

    const [searchState, setSearchState] = useState<SearchType>({
        year: `선택`,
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

    const {
        data: standardMaintenanceStatSearchApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard', 'maintenance-stat', 'search', currentPage, searchState.year],
        queryFn: async () => {
            let target_year: undefined | string = undefined;
            if (searchState.year !== '선택') {
                target_year = searchState.year
            }

            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/maintenance-stat/search`;
            const response = await axios.post(apiUrl, {
                pageSize,
                currentPage,
                target_year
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
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} />
            <TableSection mockData={standardMaintenanceStatSearchApiResponse ?? []} totalCount={tableData.totalCount} />
        </>
    );
};

export default MaintenanceReviewYear;
