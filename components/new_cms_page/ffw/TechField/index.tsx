'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    count: string;
    searchValue: string;
}

const TechField = () => {
    const [queryState, setQueryState] = useState<SearchType>({
        count: '10',
        searchValue: '',
    });
    const path = usePathname();
    // 페이지 사이즈는 "제출된 값" 기준
    const pageSize = useMemo(() => parseInt(queryState.count || '10', 10), [queryState.count]);
    const blockSize = 10;

    const router = useRouter();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['tech-field', queryState.count, queryState.searchValue, currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/areas`;
            const params = {
                size: queryState.count,
                ...(queryState.searchValue && { keyword: queryState.searchValue }),
            };
            const response = await axios.get(apiUrl, { params });
            return response.data.data.areaList;
        },
        select: (data: any) => {
            //TODO: API pagenation obj값 적용체크
            return {
                ...data,
                content: data.map((area: any) => ({
                    ...area,
                    id: area.rowNum,
                    category: area.category,
                    content: <div dangerouslySetInnerHTML={{ __html: area.contents }} />,
                    file: area.forumAreaThumbImageNm,
                    color: area.color,
                    active: area.activeYn === 'Y' ? '활성' : '비활성',
                })),
            };
        },
        // 선택 사항: 이전 데이터 유지로 UX 부드럽게
        // placeholderData: keepPreviousData,
    });

    // ✅ 여기서만 부모가 상태를 갱신 -> 이때만 쿼리 재요청 + 리렌더
    const handleSearchSubmit = useCallback(
        (next: SearchType) => {
            setQueryState(next);
            router.replace(`${path}?page=1`); // 검색 시 페이지 초기화 (선택)
        },
        [router, path]
    );

    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onPageChange = useCallback(
        (pageNumber: number) => {
            router.push(`${path}?page=${pageNumber}`);
        },
        [router, path]
    );

    if (isLoading || !rawData) {
        return <LoadingDialog isLoading={true} />;
    }

    return (
        <>
            <Title>기술분야 관리</Title>
            <SearchSection searchState={queryState} onSubmit={handleSearchSubmit} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={rawData?.totalElements ?? 0} apiData={rawData?.content} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil((rawData?.totalElements ?? 0) / pageSize)} />
        </>
    );
};

export default TechField;
