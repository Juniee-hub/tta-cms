'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    isSubmission: string;
    cate: string;
    searchValue: string;
}

interface SearchParams {
    search: undefined | string;
    data: undefined | string;
    isSubmission?: string;
}

interface TableDataType {
    totalCount: number;
}

const TITLE = `IPR 확약서 제출관리`;

const WrittenManageSubmissions = () => {
    const pageSize = 10;

    const [searchState, setSearchState] = useState<SearchType>({
        isSubmission: `전체`,
        cate: `전체`,
        searchValue: ``,
    });

    const [searchParamsState, setSearchParamsState] = useState<SearchParams>({
        search: undefined,
        data: undefined,
        isSubmission: undefined,
    });

    const [tableData, setTableData] = useState<TableDataType>({
        totalCount: 0,
    });

    const onSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onSubmit = () => {
        let search: undefined | string = undefined;
        if (searchState.cate !== '전체' && searchState.cate !== '선택') {
            if (searchState.searchValue == '') {
                return;
            }
            // SearchSection의 DROPDOWN_ITEMS에서 value 찾기
            const DROPDOWN_ITEMS = [
                { label: '전체', value: undefined },
                { label: '관련 번호', value: 'std_no' },
                { label: '관련 표준명', value: 'std_name' },
                { label: '지식재산권자', value: 'cap_name' },
                { label: '건 수', value: 'count' },
                { label: '제출일', value: 'submit_date' },
            ];
            const selectedItem = DROPDOWN_ITEMS.find((item) => item.label === searchState.cate);
            search = selectedItem?.value ?? undefined;
        }

        let isSubmission: string | undefined = undefined;
        if (searchState.isSubmission !== '전체') {
            isSubmission = searchState.isSubmission === '제출' ? 'Y' : 'N';
        }

        setSearchParamsState({
            search: search,
            data: searchState.searchValue || undefined,
            isSubmission: isSubmission,
        });

        refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/apps/STC/iprProcessing/writtenManageSubmissions?page=${pageNumber}`);
    };

    // table api 호출
    const {
        data: iprPromiseList,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard', 'ipr', 'promise', 'list', currentPage, searchParamsState.search, searchParamsState.data, searchParamsState.isSubmission],
        queryFn: async () => {
            const apiUrl = `/api/v1/stc/cms/standard/ipr/promise/list`;
            const requestBody: any = {
                pageSize,
                currentPage,
            };

            if (searchParamsState.search) {
                requestBody.search = searchParamsState.search;
            }
            if (searchParamsState.data) {
                requestBody.data = searchParamsState.data;
            }
            if (searchParamsState.isSubmission) {
                requestBody.isSubmission = searchParamsState.isSubmission;
            }

            const response = await axios.post(apiUrl, requestBody);

            setTableData({
                totalCount: response.data.body.totalCnt,
            });
            return response.data;
        },
        select: (data) => data.body.list.map((item: any) => ({
            ...item,
            id: item.rn,
        })),
    });

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection mockData={iprPromiseList ?? []} totalCount={tableData.totalCount} />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                totalCount={Math.ceil(tableData.totalCount / pageSize)}
            />
        </>
    );
};

export default WrittenManageSubmissions;
