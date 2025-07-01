'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { FFW } from '@/constants/routes';

const mockData = [
    {
        id: '00',
        field: '분야',
        title: '포럼명',
        representativeRole: '대표역할',
    },
    {
        id: '01',
        field: '분야',
        title: '포럼명',
        representativeRole: '대표역할',
    },
    {
        id: '02',
        field: '분야',
        title: '포럼명',
        representativeRole: '대표역할',
    },
    {
        id: '03',
        field: '분야',
        title: '포럼명',
        representativeRole: '대표역할',
    },
    {
        id: '04',
        field: '분야',
        title: '포럼명',
        representativeRole: '대표역할',
    },
    {
        id: '05',
        field: '분야',
        title: '포럼명',
        representativeRole: '대표역할',
    },
    {
        id: '06',
        field: '분야',
        title: '포럼명',
        representativeRole: '대표역할',
    },
    {
        id: '07',
        field: '분야',
        title: '포럼명',
        representativeRole: '대표역할',
    },
    {
        id: '08',
        field: '분야',
        title: '포럼명',
        representativeRole: '대표역할',
    },
    {
        id: '09',
        field: '분야',
        title: '포럼명',
        representativeRole: '대표역할',
    },
];

export interface SearchType {
    scope: string;
    tech: string;
    type: string;
    org: string;
    state: string;
    count: string;
    searchValue: string;
}

const ForumBoard = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        scope: '전체',
        tech: '전체',
        type: '전체',
        org: '전체',
        state: '전체',
        count: '10',
        searchValue: '',
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const [items, setItems] = useState(mockData);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // TODO: 검색 기능 추가 시 사용
    const onSubmit = () => {
        //console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${FFW.FORUM.BOARD}?page=${pageNumber}`);
    };

    //TODO: 정렬된 items api 저장 필요
    const onSortSave = () => {
        alert('정렬이 변경되었습니다.');
    };

    return (
        <>
            <Title>포럼 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={10} items={items} changeItems={setItems} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} onSortSave={onSortSave} />
        </>
    );
};

export default ForumBoard;
