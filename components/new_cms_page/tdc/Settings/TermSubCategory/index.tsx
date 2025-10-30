'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { ceil } from 'lodash';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import ListAllModalContent from './ListAllModalContent';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    category: string | null;
}

const SettingsTermSubCategory = () => {
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();
    const searchParams = useSearchParams();
    const router = useRouter();

    // === URL을 단일 소스로 사용 ===
    const currentPage = Number(searchParams.get('page')) || 1;
    const categoryParam = searchParams.get('category'); // null | string
    const pageSize = 20;
    const blockSize = 10;
    const [isListAllModalOpen, setIsListAllModalOpen] = useState(false);

    // 화면에 보여줄 목록 (DnD 반영)
    const [displayItems, setDisplayItems] = useState<any[]>([]);

    // 쿼리 파라미터 갱신 헬퍼
    const pushQuery = (next: Record<string, string | null | number | undefined>) => {
        const params = new URLSearchParams(searchParams.toString());

        Object.entries(next).forEach(([k, v]) => {
            if (v === null || v === undefined || v === '') params.delete(k);
            else params.set(k, String(v));
        });

        router.push(`?${params.toString()}`);
    };

    // (검색 섹션에서 호출) 카테고리 변경 -> page=1로 리셋
    const handleSearchChange = (key: keyof SearchType, value: string) => {
        if (key !== 'category') return;
        // '전체'는 서버 파라미터를 보내지 않으니 URL에서는 제거
        const normalized = value === '전체' ? null : value;
        pushQuery({ category: normalized, page: 1 });
    };

    // 페이지 변경 시 기존 category 유지
    const onPageChange = (pageNumber: number) => {
        pushQuery({ page: pageNumber });
    };

    const { data, isLoading } = useQuery({
        // URL 파라미터 기반으로 키 구성 (객체 대신 프리미티브 사용)
        queryKey: ['termSubCategory', currentPage, pageSize, categoryParam ?? ''],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/common/pagingSmlList`, {
                params: {
                    page: currentPage,
                    size: pageSize,
                    ...(categoryParam && { upCode: categoryParam }), // '전체'는 URL에서 제거했으므로 조건부 전송
                },
            });
            return data.result;
        },
        refetchOnWindowFocus: false,
    });

    const listData = useMemo(() => {
        if (!data) return [];
        return data.items.map((item: any, index: number) => ({
            ...item,
            idx: data.pagination.totalCount - ((currentPage - 1) * pageSize + index),
            id: item.code,
            useType: item.isUse,
            usageCount: item.wordCount,
            title: item.codeName,
            order: item.ordSeq,
        }));
    }, [currentPage, data]);

    useEffect(() => {
        setDisplayItems(listData);
    }, [listData]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // DnD 종료 시 반영
    const changeItems = (nextItems: any[]) => {
        setDisplayItems(nextItems);
    };

    const onSortSave = async () => {
        messageApi.open({ type: 'loading', content: '처리중입니다.', duration: 0, key: 'msg' });

        const updateList = displayItems.map((item: any, index: number) => ({
            cd: Number(item.code),
            ordSeq: index + 1 + pageSize * (currentPage - 1),
        }));

        try {
            const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/smallCategoryListUpdate`;
            await axios.post(apiUrl, { items: updateList });

            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: async () => {
                    await queryClient.invalidateQueries({ queryKey: ['termSubCategory'] });
                },
            });
        } catch {
            messageApi.open({ type: 'error', content: '에러. 다시 시도해주세요.', key: 'msg' });
        }
    };

    const handleDelete = async () => {
        messageApi.open({
            type: 'loading',
            content: '처리중입니다.',
            duration: 0,
            key: 'msg',
        });

        try {
            const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/smallCategoryUpdate`;
            const apiListen = selectedRows.map(async (rowId: string) => {
                const formData = new FormData();
                formData.append('cd', rowId);
                formData.append('isDel', 'Y');
                await axios.post(apiUrl, formData, {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
            });
            await Promise.all(apiListen);

            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: async () => {
                    await queryClient.invalidateQueries({ queryKey: ['termSubCategory'] });
                },
            });
        } catch {
            messageApi.open({ type: 'error', content: '에러. 다시 시도해주세요.', key: 'msg' });
        }
    };

    if (isLoading) return <LoadingDialog isLoading />;

    // SearchSection에는 URL에서 읽은 값을 내려줌 (표시는 '전체' 처리)
    const searchStateForView: SearchType = { category: categoryParam ?? null };

    return (
        <>
            {contextHolder}
            <Title>용어 소분류</Title>
            <SearchSection searchState={searchStateForView} onSearchChange={handleSearchChange} />
            <TableSection
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                handleRowSelect={handleRowSelect}
                items={displayItems}
                listData={listData}
                changeItems={changeItems}
                searchState={searchStateForView}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={blockSize}
                totalCount={ceil((data?.pagination.totalCount ?? 0) / pageSize)}
                selectedRows={selectedRows}
                setIsListAllModalOpen={setIsListAllModalOpen}
                onSortSave={onSortSave}
                onDelete={handleDelete}
                searchState={searchStateForView}
            />
            <ListAllModalContent isOpen={isListAllModalOpen} onClose={() => setIsListAllModalOpen(false)} />
        </>
    );
};

export default SettingsTermSubCategory;
