'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export interface SearchType {
    searchValue: string;
}

const TITLE = `아카이브`;

const Archive = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: ``,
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

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/acceptanceAssignmentProposals?page=${pageNumber}`);
    };

    const mockData = [
        {
            제목: '정보통신국가표준',
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
        },
        {
            제목: '국민편익표준제안',
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection mockData={mockDataWithId} totalCount={mockDataWithId.length} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default Archive;
