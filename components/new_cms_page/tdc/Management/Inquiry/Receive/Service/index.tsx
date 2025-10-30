'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { ceil } from 'lodash';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import TabSection from '../TabSection';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import TapType from './TableSection';

export interface SearchType {
    type: string;
    searchValue: string;
}

const transType: Record<string, string> = {
    작성자: 'title',
    제목: 'name',
};

const InquiryService = () => {
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const pageSize = 20;
    const blockSize = 10;

    // @ts-ignore
    const [tab, setTab] = useState<TapType>('서비스 사용법 문의');

    /** 1) 입력 전용 상태(draft) */
    const [draftSearch, setDraftSearch] = useState<SearchType>({
        type: '제목',
        searchValue: '',
    });

    /** 2) 실제로 API에 적용되는 상태(applied) */
    const [appliedSearch, setAppliedSearch] = useState<SearchType>({
        type: '제목',
        searchValue: '',
    });

    const { data, isLoading } = useQuery({
        // 오직 currentPage와 appliedSearch에만 의존 → 입력 중에는 리패치 X
        queryKey: ['inquiryReceive', tab, currentPage, appliedSearch.type, appliedSearch.searchValue],
        queryFn: async () => {
            const params: Record<string, any> = {
                page: currentPage,
                size: pageSize,
                ...(appliedSearch.searchValue && { searchKeyword: appliedSearch.searchValue }),
                ...(appliedSearch.type && { searchType: transType[appliedSearch.type] }),
            };
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/inquiry/received/serviceHowtoList`, { params });
            return data.result;
        },
        staleTime: 30_000,
    });

    const listData = useMemo(() => {
        if (!data) return [];
        return (data?.serviceHowtoList ?? []).map((item: any, index: number) => {
            return {
                ...item,
                idx: data.pagination.totalCount - ((currentPage - 1) * pageSize + index),
                id: item.inquiryId,
                title: item.title,
                writer: item.name,
                registerDate: item.regDate,
            };
        });
    }, [currentPage, data]);

    /** 입력값 변경: draftSearch만 변경 */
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
            <Title>수신</Title>
            <TabSection currentTap={tab} />
            <SearchSection searchState={draftSearch} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={data?.pagination?.totalCount ?? 0} listData={listData} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil((data?.pagination?.totalCount ?? 0) / pageSize)} />
        </>
    );
};

export default InquiryService;
