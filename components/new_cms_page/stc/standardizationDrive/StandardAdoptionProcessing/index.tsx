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

const TITLE = `표준채택처리`;

const StandardAdoptionProcessing = () => {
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
        router.push(`/stc/standardizationDrive/standardAdoptionProcessing?page=${pageNumber}`);
    };

    const mockData = [
        {
            classificationSort: `제정`,
            standardSort: '표준',
            taskNum: '00000000',
            linkText: { link: '/stc/standardizationDrive/standardAdoptionProcessing/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `운영위검토`,
            contact: `홍길동`,
        },
        {
            classificationSort: `개정`,
            standardSort: '기술보고서',
            taskNum: '00000000',
            linkText: { link: '/stc/standardizationDrive/standardAdoptionProcessing/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `운영위검토`,
            contact: `홍길동`,
        },
        {
            classificationSort: `폐지`,
            standardSort: '기술규격',
            taskNum: '00000000',
            linkText: { link: '/stc/standardizationDrive/standardAdoptionProcessing/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `운영위검토`,
            contact: `홍길동`,
        },
        {
            classificationSort: `제정`,
            standardSort: '표준',
            taskNum: '00000000',
            linkText: { link: '/stc/standardizationDrive/standardAdoptionProcessing/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `운영위검토`,
            contact: `홍길동`,
        },
        {
            classificationSort: `개정`,
            standardSort: '기술보고서',
            taskNum: '00000000',
            linkText: { link: '/stc/standardizationDrive/standardAdoptionProcessing/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `운영위검토`,
            contact: `홍길동`,
        },
        {
            classificationSort: `폐지`,
            standardSort: '기술규격',
            taskNum: '00000000',
            linkText: { link: '/stc/standardizationDrive/standardAdoptionProcessing/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `운영위검토`,
            contact: `홍길동`,
        },
        {
            classificationSort: `제정`,
            standardSort: '표준',
            taskNum: '00000000',
            linkText: { link: '/stc/standardizationDrive/standardAdoptionProcessing/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `운영위검토`,
            contact: `홍길동`,
        },
        {
            classificationSort: `개정`,
            standardSort: '기술보고서',
            taskNum: '00000000',
            linkText: { link: '/stc/standardizationDrive/standardAdoptionProcessing/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `운영위검토`,
            contact: `홍길동`,
        },
        {
            classificationSort: `폐지`,
            standardSort: '기술규격',
            taskNum: '00000000',
            linkText: { link: '/stc/standardizationDrive/standardAdoptionProcessing/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `운영위검토`,
            contact: `홍길동`,
        },
        {
            classificationSort: `제정`,
            standardSort: '표준',
            taskNum: '00000000',
            linkText: { link: '/stc/standardizationDrive/standardAdoptionProcessing/detail', data: '제안표준명 00' },
            org: `관련 표준화위원회`,
            status: `운영위검토`,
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

export default StandardAdoptionProcessing;
