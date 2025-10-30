'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import TabSection from './TabSection';
import { ISO } from '@/constants/routes';
import { useGetOverviewList } from './api';

export interface SearchType {
    searchValue: string;
}

export type TapType = 'JTC1' | 'ISO' | 'IEC';

// Tab Type을 cmtType으로 변환하는 함수
const getCmtType = (tapType: TapType): 'A' | 'B' | 'C' => {
    const cmtTypeMap: Record<TapType, 'A' | 'B' | 'C'> = {
        JTC1: 'A',
        ISO: 'B',
        IEC: 'C',
    };
    return cmtTypeMap[tapType];
};

const Outline = () => {
    const [currentTap, setCurrentTap] = useState<TapType>('JTC1');
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // API 호출
    const { data, isLoading, isError } = useGetOverviewList({
        cmtType: getCmtType(currentTap),
        page: currentPage - 1, // API는 0부터 시작
        size: 10,
        sort: 'no,desc',
    });

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.OUTLINE}?page=${pageNumber}`);
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    const overviewList = data?.overviewList?.content || [];
    const totalCount = data?.overviewList?.totalElements || 0;
    const totalPages = data?.overviewList?.totalPages || 0;

    return (
        <>
            <Title>개요 관리</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                data={overviewList} 
                totalCount={totalCount} 
                isLoading={isLoading}
                isError={isError}
            />
            <BottomSection 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={overviewList.length} 
                totalCount={totalPages} 
            />
        </>
    );
};

export default Outline;
