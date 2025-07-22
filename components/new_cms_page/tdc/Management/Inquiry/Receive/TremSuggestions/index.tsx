'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { TDC } from '@/constants/routes';
import TabSection from '../TabSection';

export interface SearchType {
    type: string;
    searchValue: string;
}

const InquiryTermSuggestions = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        type: '제목',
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

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        //console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${TDC.MANAGEMENT.INQUIRY.RECEIVE.TERM_SUGGESTIONS}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>수신</Title>
            <TabSection currentTap="용어 제안" />
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default InquiryTermSuggestions;
