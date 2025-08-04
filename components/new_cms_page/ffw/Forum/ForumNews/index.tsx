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
    scope: string;
    tech: string;
    type: string;
    org: string;
    state: string;
    count: string;
    searchValue: string;
}

const ForumNews = () => {
    const path = usePathname();

    const pageSize = 10;
    const blockSize = 10;

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['forum-news', searchParams?.get('page')],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/newss`;
            const returnData = await axios.get(apiUrl, {
                params: {
                    page: currentPage ? currentPage - 1 : 0,
                    size: pageSize,
                    sort: 'releaseDate,desc',
                    ...(searchState.searchValue && { keyword: searchState.searchValue }),
                },
            });
            return returnData.data.data.newsList;
        },
        select: (data) => {
            const newDataArray = data.content.map((item) => ({
                ...item,
                id: item.rowNum,
                category: item.category,
                organization: item.forumName,
                title: item.forumTitle,
                state: item.status,
                registerDate: item.regDate,
                publishDate: item.pubDate,
            }));
            return { ...data, content: newDataArray };
        },
    });

    const [searchState, setSearchState] = useState<SearchType>({
        scope: '전체',
        tech: '전체',
        type: '전체',
        org: '전체',
        state: '전체',
        count: '10',
        searchValue: '',
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };
    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        //console.log(searchState);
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
            <Title>포럼 소식</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} listData={rawData.content} totalCount={rawData.totalElements} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(rawData.totalElements / pageSize)} />
        </>
    );
};

export default ForumNews;
