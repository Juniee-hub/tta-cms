'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { message } from 'antd';
import dayjs from 'dayjs';
import { ceil } from 'lodash';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    searchValue: string;
}

const Authors = () => {
    const searchParams = useSearchParams();
    const router = useRouter();

    const currentPage = Number(searchParams?.get('page')) || 1;
    const initialQuery = searchParams?.get('q') ?? '';

    // 입력값(타이핑 상태)
    const [searchState, setSearchState] = useState<SearchType>({ searchValue: initialQuery });
    // 실제로 API에 사용할 확정 검색어 (엔터/버튼에서만 변경)
    const [committedSearch, setCommittedSearch] = useState<string>(initialQuery);
    const [messageApi, contextHolder] = message.useMessage();
    const pageSize = 20;
    const blockSize = 10;

    const { data, isLoading } = useQuery({
        queryKey: ['termAuthor', currentPage, pageSize, committedSearch],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/committeeList`, {
                params: {
                    page: currentPage,
                    size: pageSize,
                    searchTerm: committedSearch || undefined, // ✅ 입력 중엔 호출 안 됨
                },
            });
            return data.result;
        },
    });

    const listData = useMemo(() => {
        if (!data) return [];
        return data.items.map((item: any, index: number) => ({
            ...item,
            idx: data.pagination.totalCount - ((currentPage - 1) * pageSize + index),
            id: item.adminSeq,
            name: item.adminNm,
            affiliation: item.adminOrg,
            registerDate: dayjs(item.regDate).format('YYYY-MM-DD'),
        }));
    }, [currentPage, data]);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({ ...prev, [key]: value }));
    };

    const onPageChange = (pageNumber: number) => {
        const q = committedSearch ? `&q=${encodeURIComponent(committedSearch)}` : '';
        router.push(`?page=${pageNumber}${q}`);
    };

    const onSubmit = () => {
        const next = searchState.searchValue.trim();
        setCommittedSearch(next); // ✅ 여기서만 검색어 확정 → 자동 refetch
        router.push(`?page=1${next ? `&q=${encodeURIComponent(next)}` : ''}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            {contextHolder}
            <Title>집필위원</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={data.pagination.totalCount} listData={listData} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil((data.pagination.totalCount ?? 0) / pageSize)} />
        </>
    );
};

export default Authors;
