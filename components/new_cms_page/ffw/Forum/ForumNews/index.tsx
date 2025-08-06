'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { TECH_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { z } from 'zod';
import { BottomSection } from './BottomSection';
import { SearchSection } from './SearchSection';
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

const ServerDataSchema = z.object({
    forumNewsNo: z.number(),
    rowNum: z.number(),
    category: z.string(),
    forumName: z.string(),
    forumTitle: z.string(),
    status: z.string(),
    regDate: z.union([z.string(), z.date()]),
    pubDate: z.union([z.string(), z.date()]),
});

type ServerData = z.infer<typeof ServerDataSchema>;

export type CheckboxType = 'hide' | 'complete' | 'wait';

export const techTextToNumber = (tech: string) => {
    return TECH_DROPDOWN_ITEMS.findIndex((item) => item === tech);
};

export const ForumNews = () => {
    const path = usePathname();
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const [searchState, setSearchState] = useState<SearchType>({
        scope: '전체',
        tech: '전체',
        type: '전체',
        org: '전체',
        state: '전체',
        count: '10',
        searchValue: '',
    });

    const pageSize = parseInt(searchState.count || '10');
    const blockSize = 10;

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['forum-news', searchParams?.get('page'), searchState],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/newss`;
            const returnData = await axios.get(apiUrl, {
                params: {
                    page: currentPage ? currentPage - 1 : 0,
                    size: searchState.count,
                    ...(searchState.scope !== '전체' && { natType: searchState.scope }),
                    ...(searchState.tech !== '전체' && { forumAreaNo: techTextToNumber(searchState.tech) }),
                    ...(searchState.type !== '전체' && { category: searchState.type }),
                    ...(searchState.org !== '전체' && { forumName: searchState.org }),
                    ...(searchState.searchValue && { keyword: searchState.searchValue }),
                },
            });
            return returnData.data.data.newsList;
        },
        select: (data) => {
            const newDataArray = data.content.map((item: ServerData) => ({
                ...item,
                checkbox: item.forumNewsNo,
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
        console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    const handleCheckboxChange = async (type: CheckboxType) => {
        // selectedRows 값이 없을때
        if (selectedRows.length === 0) {
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
            return; // 유효하지 않으면 제출 중단
        }

        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                duration: 0,
                key: 'msg',
            });

            await axios.post(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/newss/update-new-status`, {
                updateList: selectedRows.map((rowId) => ({
                    //id값으로 rawData의 forumNewsNo 값 찾기
                    forumNewsNo: rawData.content.find((item) => item.rowNum === Number(rowId))?.forumNewsNo || Number(rowId),
                    status: type === 'hide' ? '숨김' : '완료',
                })),
            });
            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['forum-news']);
                    setSelectedRows([]);
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
            throw error;
        }
    };

    if (isLoading)
        return (
            <>
                <LoadingDialog isLoading={true} />
            </>
        );

    return (
        <>
            {contextHolder}
            <Title>포럼 소식</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} listData={rawData.content} totalCount={rawData.totalElements} />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={blockSize}
                totalCount={ceil(rawData.totalElements / pageSize)}
                handleCheckboxChange={handleCheckboxChange}
            />
        </>
    );
};
