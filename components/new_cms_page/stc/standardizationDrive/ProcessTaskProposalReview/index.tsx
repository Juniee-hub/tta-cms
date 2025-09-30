'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import BottomSearchSection from './BottomSearchSection';

export interface SearchType {
    cate: string;
    searchValue: string;
}

export interface ReviewSearchType {
    cate: string;
}

const TITLE = `과제제안검토처리`;

const ProcessTaskProposalReview = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        cate: `선택`,
        searchValue: ``,
    });
    const [reviewSearchState, setReviewSearchState] = useState<ReviewSearchType>({
        cate: `전체`,
    });

    const onSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };
    const onChangeReviewSearch = (key: keyof ReviewSearchType, value: string) => {
        setReviewSearchState((prev) => ({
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
    const onSubmitReview = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/processTaskProposalReview?page=${pageNumber}`);
    };

    const mockData = [
        {
            num: '표준',
            sort: '00000000',
            title: `제안표준명 00`,
            date: `YYYY-MM-DD`,
            org: `관련 표준화위원회`,
            name: `홍길동`,
            status: `보완요청`,
            review: { url: `/stc/standardizationDrive/processTaskProposalReview/detail`, propel: `추진불필요` },
        },
        {
            num: '기술보고서',
            sort: '00000000',
            title: `제안표준명 00`,
            date: `YYYY-MM-DD`,
            org: `관련 표준화위원회`,
            name: `홍길동`,
            status: `보완요청`,
            review: { url: `/stc/standardizationDrive/processTaskProposalReview/detail`, propel: `추진필요` },
        },
        {
            num: '기술규격',
            sort: '00000000',
            title: `제안표준명 00`,
            date: `YYYY-MM-DD`,
            org: `관련 표준화위원회`,
            name: `홍길동`,
            status: `보완요청`,
            review: ``,
        },
        {
            num: '표준',
            sort: '00000000',
            title: `제안표준명 00`,
            date: `YYYY-MM-DD`,
            org: `관련 표준화위원회`,
            name: `홍길동`,
            status: `보완요청`,
            review: ``,
        },
        {
            num: '기술보고서',
            sort: '00000000',
            title: `제안표준명 00`,
            date: `YYYY-MM-DD`,
            org: `관련 표준화위원회`,
            name: `홍길동`,
            status: `보완요청`,
            review: ``,
        },
        {
            num: '기술규격',
            sort: '00000000',
            title: `제안표준명 00`,
            date: `YYYY-MM-DD`,
            org: `관련 표준화위원회`,
            name: `홍길동`,
            status: `보완요청`,
            review: ``,
        },
        {
            num: '표준',
            sort: '00000000',
            title: `제안표준명 00`,
            date: `YYYY-MM-DD`,
            org: `관련 표준화위원회`,
            name: `홍길동`,
            status: `보완요청`,
            review: ``,
        },
        {
            num: '기술보고서',
            sort: '00000000',
            title: `제안표준명 00`,
            date: `YYYY-MM-DD`,
            org: `관련 표준화위원회`,
            name: `홍길동`,
            status: `보완요청`,
            review: ``,
        },
        {
            num: '기술규격',
            sort: '00000000',
            title: `제안표준명 00`,
            date: `YYYY-MM-DD`,
            org: `관련 표준화위원회`,
            name: `홍길동`,
            status: `보완요청`,
            review: ``,
        },
        {
            num: '표준',
            sort: '00000000',
            title: `제안표준명 00`,
            date: `YYYY-MM-DD`,
            org: `관련 표준화위원회`,
            name: `홍길동`,
            status: `보완요청`,
            review: ``,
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
            <BottomSearchSection searchState={reviewSearchState} onSearchChange={onChangeReviewSearch} onSubmit={onSubmitReview} />
        </>
    );
};

export default ProcessTaskProposalReview;
