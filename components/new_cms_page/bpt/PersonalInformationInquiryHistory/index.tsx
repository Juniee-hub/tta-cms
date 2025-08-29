'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    performanceWork: string;
    keyword: string;
    searchValue: string;
}

const PersonalInformationInquiryHistory = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        performanceWork: `전체`,
        keyword: `전체`,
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
    const path = usePathname();
    const pageSize = 10;
    const blockSize = 10;

    const { data: rawData, isLoading } = useQuery({
        // ✅ 적용된 검색값과 페이지가 바뀔 때만 재요청
        queryKey: ['privacy-log', searchState, currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/privacy-log`;
            const params: Record<string, string | number> = {};
            // if (appliedSearch.range) params.filter = appliedSearch.range;
            // if (appliedSearch.date) params.date = appliedSearch.date;
            // 서버가 페이지/사이즈를 받는다면 함께 넘기세요
            params.page = currentPage;
            params.limit = pageSize;

            const { data } = await axios.get(apiUrl, { params });
            return data.result;
        },
    });

    const listData = useMemo(() => {
        if (!rawData) return [];
        return rawData.logs.map((item: any, index: number) => ({
            ...item,
            id: rawData.totalCount - pageSize * (currentPage - 1) - index,
            informationSubjectId: item.ownerId,
            informationSubjectName: item.ownerName,
            handlerInformationId: item.accessId,
            handlerInformationName: item.accessName,
            performanceWork: item.op,
            goal: item.purpose,
            ip: item.ip,
            confirmDate: dayjs(item.createdAt).format('YYYY.MM.DD'),
        }));
    }, [currentPage, rawData]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {};

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };
    useEffect(() => {
        setSelectedRows([]);
    }, [currentPage, searchState.performanceWork, searchState.keyword, searchState.searchValue]);

    const tableKey = `${currentPage}-${searchState.performanceWork}-${searchState.keyword}-${searchState.searchValue}`;

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>개인정보조회이력</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection key={tableKey} selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={rawData?.totalCount ?? 0} listData={listData ?? []} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil((rawData?.totalCount ?? 0) / pageSize)} />
        </>
    );
};

// @ts-ignore
export default PersonalInformationInquiryHistory;
