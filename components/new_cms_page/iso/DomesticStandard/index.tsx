'use client';

import { useState, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import { useNationalStandardList } from './hooks/useNationalStandard';

export interface SearchType {
    searchValue1: string; // 검색조건: 0=전체,1=표준번호,2=표준명
    committeeType: string; // searchValue2: 위원회 구분
    specializedCommitteeType: string; // searchValue3: 전문위원회 고유번호
    state: string; // searchValue6: 상태
    version: string; // excelVer: 엑셀 버전
    searchKeyword: string; // 검색어
}

export interface DateType {
    enactmentStartDate: string; // searchValue4
    enactmentEndDate: string; // searchValue5
    revisionStartDate: string; // (사용되지 않음)
    revisionEndDate: string; // (사용되지 않음)
    verificationStartDate: string; // searchValue7
    verificationEndDate: string; // searchValue8
}

const DomesticStandard = () => {
    const searchParams = useSearchParams();
    const router = useRouter();

    const [searchState, setSearchState] = useState<SearchType>({
        searchValue1: '0', // 기본값: 전체
        committeeType: '',
        specializedCommitteeType: '',
        state: '',
        version: '1.0',
        searchKeyword: '',
    });
    const [dateState, setDateState] = useState<DateType>({
        enactmentStartDate: '',
        enactmentEndDate: '',
        revisionStartDate: '',
        revisionEndDate: '',
        verificationStartDate: '',
        verificationEndDate: '',
    });

    const [selectedRows, setSelectedRows] = useState<number[]>([]);
    const currentPage = Number(searchParams?.get('page')) || 1;
    const pageSize = 10;

    // API 호출 파라미터 구성
    const apiParams = useMemo(
        () => ({
            page: currentPage - 1, // 0-based
            size: pageSize,
            searchValue1: searchState.searchValue1 !== '0' ? searchState.searchValue1 : undefined,
            searchValue2: searchState.committeeType || undefined,
            searchValue3: searchState.specializedCommitteeType || undefined,
            searchValue4: dateState.enactmentStartDate || undefined,
            searchValue5: dateState.enactmentEndDate || undefined,
            searchValue6: searchState.state || undefined,
            searchValue7: dateState.verificationStartDate || undefined,
            searchValue8: dateState.verificationEndDate || undefined,
            searchKeyword: searchState.searchKeyword || undefined,
            excelVer: searchState.version || undefined,
        }),
        [currentPage, searchState, dateState, pageSize]
    );

    // API 호출
    const { data, isLoading, error } = useNationalStandardList(apiParams);

    const handleRowSelect = (id: number) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleDateChange = (key: keyof DateType, value: string) => {
        setDateState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onSubmit = () => {
        // 검색 시 첫 페이지로 이동
        router.push(`${ISO.DOMESTIC_STANDARD}?page=1`);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.DOMESTIC_STANDARD}?page=${pageNumber}`);
    };

    const totalCount = data?.nationalStandardList?.totalElements || 0;
    const totalPages = data?.nationalStandardList?.totalPages || 0;

    return (
        <>
            <Title>국가표준관리</Title>
            <SearchSection 
                searchState={searchState} 
                onSearchChange={handleSearchChange} 
                onDateChange={handleDateChange} 
                onSubmit={onSubmit} 
            />
            <TableSection 
                data={data?.nationalStandardList?.content || []}
                isLoading={isLoading}
                totalCount={totalCount} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
                handleRowSelect={handleRowSelect}
                searchParams={apiParams}
            />
            <BottomSection 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={10} 
                totalCount={totalPages}
                selectedRows={selectedRows}
            />
        </>
    );
};

export default DomesticStandard;
