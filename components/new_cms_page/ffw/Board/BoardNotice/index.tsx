'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import dayjs from 'dayjs';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    count: string;
    searchValue: string;
}

const BoardNotice = () => {
    const path = usePathname();
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // ✅ 실제 쿼리에 쓰이는 확정 필터
    const [filters, setFilters] = useState<SearchType>({
        count: '10',
        searchValue: '',
    });
    // ✅ 입력창용 draft (타이핑해도 fetch 안 됨)
    const [draft, setDraft] = useState<SearchType>(filters);
    const pageSize = parseInt(filters.count || '10');
    const blockSize = 10;

    const { data: rawData, isLoading } = useQuery({
        // ✅ queryKey에 draft 대신 filters만 사용
        queryKey: ['board', currentPage, filters.count, filters.searchValue],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/boards`;
            const returnData = await axios.get(apiUrl, {
                params: {
                    siteCodeId: '9',
                    boardType: '12',
                    page: currentPage ? currentPage - 1 : 0,
                    size: filters.count,
                    ...(filters.searchValue && { keyword: filters.searchValue }),
                },
            });
            return returnData.data.data.boardList;
        },
        select: (data) => {
            const newDataArray = data.content.map((item) => ({
                ...item,
                id: item.rowNum,
                title: item.title,
                registerDate: dayjs(item.createdDate).format('YYYY-MM-DD HH:mm:ss'),
                user_id: item.creator,
                user_name: '작성자명',
                file: 'File.zip',
                downloadCount: item.downloadCount,
                isVisible: item.secretFlag === 'Y' ? 'N' : 'Y',
            }));
            return { ...data, content: newDataArray };
        },
    });

    // ✅ 입력 변화는 draft만 갱신
    const handleDraftChange = (key: keyof SearchType, value: string) => {
        setDraft((prev) => ({ ...prev, [key]: value }));
    };

    // ✅ Enter/버튼 클릭 시에만 filters 커밋 → fetch 발생
    const onSubmit = () => {
        // 검색 시 페이지는 1로 리셋하는 게 일반적
        if (currentPage !== 1) {
            router.push(`${path}?page=1`);
        }
        setFilters(draft);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading || !rawData)
        return (
            <>
                <LoadingDialog isLoading={true} />
            </>
        );

    return (
        <>
            <Title>공지사항</Title>
            <SearchSection searchState={draft} onSearchChange={handleDraftChange} onSubmit={onSubmit} />
            <TableSection listData={rawData.content} totalCount={rawData?.totalElements} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default BoardNotice;
