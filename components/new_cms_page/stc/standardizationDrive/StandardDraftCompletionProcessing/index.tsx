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

const TITLE = `표준초안완료처리`;

const StandardDraftCompletionProcessing = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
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
    const currentPage = Number(searchParams?.get('page')) || 1;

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
        router.push(`/stc/standardizationDrive/standardDraftCompletionProcessing?page=${pageNumber}`);
    };

    const mockData = [
        {
            taskNum: '00000000',

            linkText: { link: `/stc/standardizationDrive/standardDraftCompletionProcessing/detail`, data: `제안표준명 00` },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',

            linkText: { link: `/stc/standardizationDrive/standardDraftCompletionProcessing/detail`, data: `제안표준명 00` },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',

            linkText: { link: `/stc/standardizationDrive/standardDraftCompletionProcessing/detail`, data: `제안표준명 00` },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',

            linkText: { link: `/stc/standardizationDrive/standardDraftCompletionProcessing/detail`, data: `제안표준명 00` },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',

            linkText: { link: `/stc/standardizationDrive/standardDraftCompletionProcessing/detail`, data: `제안표준명 00` },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',

            linkText: { link: `/stc/standardizationDrive/standardDraftCompletionProcessing/detail`, data: `제안표준명 00` },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',

            linkText: { link: `/stc/standardizationDrive/standardDraftCompletionProcessing/detail`, data: `제안표준명 00` },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',

            linkText: { link: `/stc/standardizationDrive/standardDraftCompletionProcessing/detail`, data: `제안표준명 00` },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',

            linkText: { link: `/stc/standardizationDrive/standardDraftCompletionProcessing/detail`, data: `제안표준명 00` },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',

            linkText: { link: `/stc/standardizationDrive/standardDraftCompletionProcessing/detail`, data: `제안표준명 00` },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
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

export default StandardDraftCompletionProcessing;
