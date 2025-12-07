'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection, { DROPDOWN_ITEMS } from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import BottomSearchSection from './BottomSearchSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    cate: string;
    searchValue: string;
}

export interface ReviewSearchType {
    cate: string;
}

interface TableDataType {
    totalCount: number
}

const TITLE = `과제제안검토처리`;

const ProcessTaskProposalReview = () => {
    const pageSize = 10;

    const [searchState, setSearchState] = useState<SearchType>({
        cate: `선택`,
        searchValue: ``,
    });
    const [reviewSearchState, setReviewSearchState] = useState<ReviewSearchType>({
        cate: `전체`,
    });
    const [tableData, setTableData] = useState<TableDataType>({
        totalCount: 10,
    })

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
        refetch();
    };

    const onSubmitReview = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/apps/STC/standardizationDrive/processTaskProposalReview?page=${pageNumber}`);
    };


    const {
        data: standardReviewProposalApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard-submit-proposal-list', currentPage],
        queryFn: async () => {
            let search: undefined | string = undefined;
            if (searchState.cate !== '전체' && searchState.cate !== '선택') {
                search = DROPDOWN_ITEMS.findIndex((item) => item === searchState.cate) * 10 + ''
            }
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/review-proposal/list`;
            const response = await axios.post(apiUrl, {
                pageSize,
                currentPage,
                search,
                data: searchState.searchValue
            });

            setTableData({
                totalCount: response.data.body.totalCnt
            })

            return response.data;
        },
        select: (data) => data.body.list.map((item) => ({
            ...item,
            id: item.pk
        })),
    });


    const ids = (standardReviewProposalApiResponse ?? []).map((item) => item.pk);

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection
                mockData={standardReviewProposalApiResponse ?? []}
                ids={ids}
                selectedRows={selectedRows}
                onClickRowSelectButton={onClickRowSelectButton}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
                totalCount={tableData.totalCount}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={10}
                totalCount={Math.ceil(tableData.totalCount / pageSize)}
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
