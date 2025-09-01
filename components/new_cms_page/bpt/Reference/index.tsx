'use client';

import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    searchValue: string;
    limit: number;
}

type Props = {
    boardType: string;
};

const Reference = ({ boardType }: Props) => {
    // ✅ 실제 조회에 사용되는 상태
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
        limit: 10,
    });

    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const path = usePathname();

    // 페이지 당 개수는 선택한 limit을 그대로 사용
    const pageSize = searchState.limit;
    const blockSize = 10;

    const { data: rawData, isLoading } = useQuery({
        // ✅ 검색값/페이지가 바뀔 때만 재요청
        queryKey: ['board', boardType, searchState, currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/article/${boardType.toUpperCase()}`;
            const params: Record<string, string | number> = {
                // ✅ API 요구사항: q, limit
                q: searchState.searchValue ?? '',
                limit: searchState.limit ?? 10,
                // 페이지가 있다면 함께 전달 (서버가 무시하더라도 무해)
                page: currentPage,
            };

            const { data } = await axios.get(apiUrl, { params });
            return data.result;
        },
    });

    const listData = useMemo(() => {
        if (!rawData) return [];
        return rawData.articles.map((item: any, index: number) => ({
            ...item,
            id: rawData.totalCount - pageSize * (currentPage - 1) - index,
            linkText: { link: `${path}/form/${item.id}`, data: item.title },
            cate: item.author,
            exhibitionStatus: item.isExposed ? 'Y' : 'N',
            view: item.viewCount,
            registrationDay: dayjs(item.createdAt).format('YYYY-MM-DD'),
        }));
    }, [currentPage, rawData, pageSize, path]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // ✅ SearchSection에서 제출 시에만 검색 상태 적용 + 페이지 1로 이동
    const onSubmit = (next: SearchType) => {
        setSearchState({
            searchValue: next.searchValue ?? '',
            limit: Number(next.limit) || 10,
        });
        router.push(`${path}?page=1`);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>자료실</Title>
            <SearchSection searchState={searchState} onSubmit={onSubmit} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={rawData?.totalCount ?? 0} listData={listData ?? []} />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={blockSize}
                totalCount={ceil((rawData?.totalCount ?? 0) / pageSize)}
                totalItems={rawData?.totalCount ?? 0}
            />
        </>
    );
};

export default Reference;
