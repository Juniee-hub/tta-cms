'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export interface SearchType {
    cate: string;
    searchValue: string;
}

const TITLE = `과제 처리`;

const TaskHandling = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        cate: `선택`,
        searchValue: ``,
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

    const handleSelectAll = (ids: string[]) => {
        setSelectedRows(ids);
    };
    const handleUnSelectAll = () => {
        setSelectedRows([]);
    };
    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/taskHandling?page=${pageNumber}`);
    };

    const mockData = [
        {
            standardSort: '표준',
            taskNum: '0000-0000',
            linkText: { link: '/stc/standardizationDrive/taskHandling/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `의견수렴완료`,
            contact: `홍길동`,
        },
        {
            standardSort: '기술보고서',
            taskNum: '0000-0000',
            linkText: { link: '/stc/standardizationDrive/taskHandling/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `의견수렴완료`,
            contact: `홍길동`,
        },
        {
            standardSort: '기술규격',
            taskNum: '0000-0000',
            linkText: { link: '/stc/standardizationDrive/taskHandling/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `의견수렴완료`,
            contact: `홍길동`,
        },
        {
            standardSort: '표준',
            taskNum: '0000-0000',
            linkText: { link: '/stc/standardizationDrive/taskHandling/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `의견수렴완료`,
            contact: `홍길동`,
        },
        {
            standardSort: '기술보고서',
            taskNum: '0000-0000',
            linkText: { link: '/stc/standardizationDrive/taskHandling/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `의견수렴완료`,
            contact: `홍길동`,
        },
        {
            standardSort: '기술규격',
            taskNum: '0000-0000',
            linkText: { link: '/stc/standardizationDrive/taskHandling/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `의견수렴완료`,
            contact: `홍길동`,
        },
        {
            standardSort: '표준',
            taskNum: '0000-0000',
            linkText: { link: '/stc/standardizationDrive/taskHandling/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `의견수렴완료`,
            contact: `홍길동`,
        },
        {
            standardSort: '기술보고서',
            taskNum: '0000-0000',
            linkText: { link: '/stc/standardizationDrive/taskHandling/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `의견수렴완료`,
            contact: `홍길동`,
        },
        {
            standardSort: '기술규격',
            taskNum: '0000-0000',
            linkText: { link: '/stc/standardizationDrive/taskHandling/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `의견수렴완료`,
            contact: `홍길동`,
        },
        {
            standardSort: '표준',
            taskNum: '0000-0000',
            linkText: { link: '/stc/standardizationDrive/taskHandling/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `의견수렴완료`,
            contact: `홍길동`,
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    const ids = mockDataWithId.map((item) => item.id);

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection
                mockData={mockDataWithId}
                ids={ids}
                selectedRows={selectedRows}
                handleRowSelect={handleRowSelect}
                handleSelectAll={handleSelectAll}
                handleUnSelectAll={handleUnSelectAll}
                totalCount={10}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={10}
                totalCount={30}
                selectedRows={selectedRows}
                ids={ids}
                handleSelectAll={handleSelectAll}
                handleUnSelectAll={handleUnSelectAll}
            />
        </>
    );
};

export default TaskHandling;
