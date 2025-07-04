'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import TabSection from './TabSection';
import { TDC } from '@/constants/routes';

export interface SearchType {
    type: string;
    searchValue: string;
}

export type TapType = '전체' | '승인' | '대기' | '반려';

const OpenapiApplicationList = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        type: '제목',
        searchValue: '',
    });
    const [currentTap, setCurrentTap] = useState<TapType>('전체');

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        //console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${TDC.OPENAPI_APPLICATIONS}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>Open API 관리</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={10} currentTap={currentTap} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default OpenapiApplicationList;
