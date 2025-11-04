'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISE } from '@/constants/routes';
import { useGetExpertActResultReportList as useGetActResultReportList } from '../hooks';

export interface SearchType {
    dmdReshNm: string;  // 수요조사명
    metgNm: string;     // 회의명
    metgPlac: string;   // 회의장소
    nm: string;         // 성명
}

export interface DropdownStateType {
    sortCount: string;
    sortField: string;
    sortDirection: 'ASC' | 'DESC';
    searchType: keyof SearchType;
}

const ActivityReport = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        dmdReshNm: '',
        metgNm: '',
        metgPlac: '',
        nm: '',
    });
    const [dropdownState, setDropdownState] = useState<DropdownStateType>({
        sortCount: '20',
        sortField: 'REG_DD',
        sortDirection: 'DESC',
        searchType: 'dmdReshNm',
    });

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // 활동 결과 보고 목록 조회
    const { data: listData, isLoading } = useGetActResultReportList({
        dmdReshNm: searchState.dmdReshNm || undefined,
        metgNm: searchState.metgNm || undefined,
        metgPlac: searchState.metgPlac || undefined,
        nm: searchState.nm || undefined,
        sortField: dropdownState.sortField,
        sortDirection: dropdownState.sortDirection,
        page: currentPage - 1,
        size: Number(dropdownState.sortCount),
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleDropdownChange = (key: keyof DropdownStateType, value: string) => {
        setDropdownState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_REPORT}?page=${pageNumber}`);
    };

    const onSubmit = () => {
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_REPORT}?page=1`);
    };

    const totalCount = listData?.totalElements || 0;
    const totalPages = listData?.totalPages || 0;

    return (
        <>
            <Title>활동결과 보고</Title>
            <SearchSection 
                searchState={searchState} 
                dropdownState={dropdownState}
                onSearchChange={handleSearchChange} 
                onDropdownChange={handleDropdownChange}
                onSubmit={onSubmit} 
            />
            <TableSection 
                data={listData?.content || []} 
                totalCount={totalCount} 
                isLoading={isLoading}
                searchState={searchState}
                dropdownState={dropdownState}
            />
            <BottomSection 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={Number(dropdownState.sortCount)} 
                totalCount={totalPages} 
            />
        </>
    );
};

export default ActivityReport;
