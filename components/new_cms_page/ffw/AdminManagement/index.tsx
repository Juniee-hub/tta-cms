'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    type: string; // API에서 내려오는 codeId를 string으로 관리 (예: '101')
    count: string; // '10' | '20' ...
    searchValue: string;
}

const AdminMangement = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        type: '', // ★ 초기값 '' 권장 (옵션 매칭 문제 방지)
        count: '10',
        searchValue: '',
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({ ...prev, [key]: value }));
    };
    const path = usePathname();
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const pageSize = parseInt(searchState.count || '10');
    const blockSize = 10;

    const { data: rawData, isLoading } = useQuery({
        queryKey: [
            'managers',
            currentPage,
            searchState.type, // ✅ 추가
            searchState.searchValue,
            pageSize, // ✅ 문자열 대신 숫자
        ],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/managers`;
            const { data } = await axios.get(apiUrl, {
                params: {
                    page: Math.max(currentPage - 1, 0),
                    size: pageSize,
                    keyword: searchState.searchValue || undefined,
                    type: searchState.type || undefined,
                },
            });
            return data.data.managerList;
        },
        select: (data) => {
            const newDataArray = data.content.map((item: any) => ({
                ...item,
                id: item.rowNum,
                userId: item.id,
                name: item.name,
                affiliation: item.company,
                mail: '-',
            }));
            return { ...data, content: newDataArray };
        },
    });

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // ★ 자식에서 넘겨준 values를 직접 사용
    const onSubmit = (data: SearchType) => {
        console.log('searchData --->', data);
        // 필요 시 부모 state 동기화(사용 패턴에 따라)
        setSearchState(data);
        // 여기서 react-query refetch 등 트리거
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading)
        return (
            <>
                <LoadingDialog isLoading={true} />
            </>
        );

    return (
        <>
            <Title>관리자 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={rawData.totalElements} listData={rawData.content} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(rawData.totalElements / pageSize)} />
        </>
    );
};

export default AdminMangement;
