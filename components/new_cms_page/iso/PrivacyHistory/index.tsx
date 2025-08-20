'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import Title from '@/components/ui/new-cms/Title';

export interface SearchType {
    searchValue: string;
}

const PrivacyHistory = () => {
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

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.PRIVACY_HISTORY}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>개인정보조회 이력</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default PrivacyHistory;
