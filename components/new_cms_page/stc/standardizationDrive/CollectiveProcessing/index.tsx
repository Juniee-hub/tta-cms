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

const TITLE = `의견수렴처리`;

const CollectiveProcessing = () => {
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
        router.push(`/stc/standardizationDrive/collectiveProcessing?page=${pageNumber}`);
    };
    function onMoveDetail() {
        router.push('/stc/standardizationDrive/collectiveProcessing/detail');
    }

    const mockData = [
        {
            title: '00000000',
            dateRange: '시작일 YYYY.MM.DD ~ 종료일 YYYY.MM.DD',
            opinion: `0건`,
            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            onClick: onMoveDetail,
        },
        {
            title: '00000000',
            dateRange: '시작일 YYYY.MM.DD ~ 종료일 YYYY.MM.DD',
            opinion: `0건`,
            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            onClick: onMoveDetail,
        },
        {
            title: '00000000',
            dateRange: '시작일 YYYY.MM.DD ~ 종료일 YYYY.MM.DD',
            opinion: `0건`,
            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            onClick: onMoveDetail,
        },
        {
            title: '00000000',
            dateRange: '시작일 YYYY.MM.DD ~ 종료일 YYYY.MM.DD',
            opinion: `0건`,
            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            onClick: onMoveDetail,
        },
        {
            title: '00000000',
            dateRange: '시작일 YYYY.MM.DD ~ 종료일 YYYY.MM.DD',
            opinion: `0건`,
            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            onClick: onMoveDetail,
        },
        {
            title: '00000000',
            dateRange: '시작일 YYYY.MM.DD ~ 종료일 YYYY.MM.DD',
            opinion: `0건`,
            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            onClick: onMoveDetail,
        },
        {
            title: '00000000',
            dateRange: '시작일 YYYY.MM.DD ~ 종료일 YYYY.MM.DD',
            opinion: `0건`,
            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            onClick: onMoveDetail,
        },
        {
            title: '00000000',
            dateRange: '시작일 YYYY.MM.DD ~ 종료일 YYYY.MM.DD',
            opinion: `0건`,
            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            onClick: onMoveDetail,
        },
        {
            title: '00000000',
            dateRange: '시작일 YYYY.MM.DD ~ 종료일 YYYY.MM.DD',
            opinion: `0건`,
            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            onClick: onMoveDetail,
        },
        {
            title: '00000000',
            dateRange: '시작일 YYYY.MM.DD ~ 종료일 YYYY.MM.DD',
            opinion: `0건`,
            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            onClick: onMoveDetail,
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

export default CollectiveProcessing;
