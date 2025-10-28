'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { ceil } from 'lodash';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import TabSection from './TabSection';

export interface SearchType {
    type: string;
    searchValue: string;
}
const transType: Record<string, string> = {
    아이디: 'ID',
    이름: 'NAME',
};
export type TapType = '전체' | '승인' | '대기' | '반려';

const OpenapiApplicationList = () => {
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const [currentTap, setCurrentTap] = useState<TapType>('전체');

    const pageSize = 20;
    const blockSize = 10;

    /** 1) 입력 전용 상태(draft) */
    const [draftSearch, setDraftSearch] = useState<SearchType>({
        type: '이름',
        searchValue: '',
    });

    /** 2) 실제로 API에 적용되는 상태(applied) */
    const [appliedSearch, setAppliedSearch] = useState<SearchType>({
        type: '이름',
        searchValue: '',
    });

    const { data, isLoading } = useQuery({
        // 오직 currentPage와 appliedSearch에만 의존 → 입력 중에는 리패치 X
        queryKey: ['openApiList', currentPage, appliedSearch.type, appliedSearch.searchValue],
        queryFn: async () => {
            const params: Record<string, any> = {
                page: currentPage,
                size: pageSize,
                ...(appliedSearch.searchValue && { searchKeyword: appliedSearch.searchValue }),
                ...(appliedSearch.type && { searchType: transType[appliedSearch.type] }),
            };
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/openApi/applicationList`, { params });
            return data.result;
        },
        staleTime: 30_000,
    });

    const listData = useMemo(() => {
        if (!data) return [];
        return (data?.applicationList ?? []).map((item: any, index: number) => {
            return {
                ...item,
                idx: data.pagination.totalCount - ((currentPage - 1) * pageSize + index),
                id: item.appId,
                state: item.statusNm,
                name: item.userName,
                user_id: item.userId,
                register_date: dayjs(item.createdAt).format('YYYY-MM-DD'),
            };
        });
    }, [currentPage, data]);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setDraftSearch((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    /** 검색 실행: draft → applied로 복사 후 페이지 1로 이동 */
    const onSubmit = () => {
        // 페이지를 1로 초기화하면서 쿼리가 바뀌도록 함
        if (currentPage !== 1) {
            router.push(`?page=1`);
        }
        setAppliedSearch(draftSearch);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>신청 목록</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            <SearchSection searchState={draftSearch} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={data?.pagination?.totalCount ?? 0} currentTap={currentTap} listData={listData} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil((data?.pagination?.totalCount ?? 0) / pageSize)} />
        </>
    );
};

export default OpenapiApplicationList;
