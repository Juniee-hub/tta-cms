'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import { ISE } from '@/constants/routes';

export interface SearchType {
    searchValue: string;
}

const CodeGroup = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [submittedSearch, setSubmittedSearch] = useState<string>('');

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 0; // 0-based
    const pageSize = 20;
    const router = useRouter();

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.CATEGORY.CODE_GROUP}?page=${pageNumber}`);
    };

    const onSubmit = () => {
        // 검색 실행
        setSubmittedSearch(searchState.searchValue);
        // 페이지를 0으로 리셋
        router.push(`${ISE.CATEGORY.CODE_GROUP}?page=0`);
    };

    return (
        <>
            <Title>코드그룹</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection page={currentPage} size={pageSize} searchValue={submittedSearch} onPageChange={onPageChange} />
        </>
    );
};

export default CodeGroup;
