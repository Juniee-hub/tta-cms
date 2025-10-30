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

const TITLE = `표준초안작성`;

const DraftingStandards = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        cate: `선택`,
        searchValue: ``,
    });

    const onSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onClickSelectAllButton = (ids: string[]) => {
        setSelectedRows(ids);
    };
    const onClickUnSelectAllButton = () => {
        setSelectedRows([]);
    };
    const onClickRowSelectButton = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/draftingStandards?page=${pageNumber}`);
    };

    const mockData = [
        {
            taskNum: '00000000',
            draftNum: '0000-0000-00',
            classification: `제정`,
            sort: `표준`,
            linkText: { link: `/stc/standardizationDrive/draftingStandards/detail`, data: `초안명 00`, param: { sort: `(구분_표준)` } },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',
            draftNum: '0000-0000-00',
            classification: `개정`,
            sort: `기술보고서`,
            linkText: { link: `/stc/standardizationDrive/draftingStandards/detail`, data: `초안명 00`, param: { sort: `(구분_기술보고서)` } },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',
            draftNum: '0000-0000-00',
            classification: `폐지`,
            sort: `기술규격`,
            linkText: { link: `/stc/standardizationDrive/draftingStandards/detail`, data: `초안명 00`, param: { sort: `(구분_기술규격)` } },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',
            draftNum: '0000-0000-00',
            classification: `제정`,
            sort: `표준`,
            linkText: { link: `/stc/standardizationDrive/draftingStandards/detail`, data: `초안명 00`, param: { sort: `(구분_표준)` } },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',
            draftNum: '0000-0000-00',
            classification: `개정`,
            sort: `기술보고서`,
            linkText: { link: `/stc/standardizationDrive/draftingStandards/detail`, data: `초안명 00`, param: { sort: `(구분_기술보고서)` } },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',
            draftNum: '0000-0000-00',
            classification: `폐지`,
            sort: `기술규격`,
            linkText: { link: `/stc/standardizationDrive/draftingStandards/detail`, data: `초안명 00`, param: { sort: `(구분_기술규격)` } },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',
            draftNum: '0000-0000-00',
            classification: `제정`,
            sort: `표준`,
            linkText: { link: `/stc/standardizationDrive/draftingStandards/detail`, data: `초안명 00`, param: { sort: `(구분_표준)` } },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',
            draftNum: '0000-0000-00',
            classification: `개정`,
            sort: `기술보고서`,
            linkText: { link: `/stc/standardizationDrive/draftingStandards/detail`, data: `초안명 00`, param: { sort: `(구분_기술보고서)` } },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',
            draftNum: '0000-0000-00',
            classification: `폐지`,
            sort: `기술규격`,
            linkText: { link: `/stc/standardizationDrive/draftingStandards/detail`, data: `초안명 00`, param: { sort: `(구분_기술규격)` } },
            org: `관련 표준화위원회`,
            editor: `홍길동`,
            status: `초안작성중`,
        },
        {
            taskNum: '00000000',
            draftNum: '0000-0000-00',
            classification: `제정`,
            sort: `표준`,
            linkText: { link: `/stc/standardizationDrive/draftingStandards/detail`, data: `초안명 00`, param: { sort: `(구분_표준)` } },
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
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection
                mockData={mockDataWithId}
                ids={ids}
                selectedRows={selectedRows}
                onClickRowSelectButton={onClickRowSelectButton}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
                totalCount={10}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={10}
                totalCount={30}
                selectedRows={selectedRows}
                ids={ids}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
            />
        </>
    );
};

export default DraftingStandards;
