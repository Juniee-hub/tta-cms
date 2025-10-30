'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import TableSection from './TableSection';

export interface SearchType {
    state: string;
    searchValue: string;
}

const SettingsTermState = () => {
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const pageSize = 20;
    const blockSize = 10;

    // 화면에 보여줄 목록을 별도로 관리 (드래그 순서 반영용)
    const [displayItems, setDisplayItems] = useState<any[]>([]);

    const { data, isLoading } = useQuery({
        queryKey: ['termState', currentPage, pageSize, searchParams],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/termStatus/list`, {
                params: {},
            });
            return data.result;
        },
    });
    const listData = useMemo(() => {
        if (!data) return [];
        return data.items.map((item: any, index: number) => ({
            ...item,
            idx: data.items.length - ((currentPage - 1) * parseInt(String(pageSize)) + index),
            id: item.cd,
            title: item.cdNm,
            useType: item.isUse,
            usageCount: item.wordCount,
            order: item.ordSeq,
        }));
    }, [currentPage, data]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`?page=${pageNumber}`);
    };

    useEffect(() => {
        setDisplayItems(listData);
    }, [listData]);

    // ✅ DnD가 끝났을 때 TableSection에서 호출하는 함수
    const changeItems = (nextItems: any[]) => {
        setDisplayItems(nextItems);
    };

    const onSortSave = async () => {
        messageApi.open({
            type: 'loading',
            content: '처리중입니다.',
            duration: 0,
            key: 'msg',
        });

        const updateList = displayItems.map((item: any, index: number) => ({
            cd: Number(item.cd),
            ordSeq: index + 1 + pageSize * (currentPage - 1),
        }));

        try {
            const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/termStatusListUpdate`;
            await axios.post(apiUrl, { items: [...updateList] });

            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: async () => {
                    await queryClient.invalidateQueries({ queryKey: ['termState'] });
                    await queryClient.invalidateQueries({ queryKey: ['termStatus'] });
                },
            });
        } catch (error) {
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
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
            const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/termStatusUpdate`;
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
                    await queryClient.invalidateQueries({ queryKey: ['termState'] });
                },
            });
        } catch (error) {
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
        }
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            {contextHolder}
            <Title>용어상태</Title>
            <TableSection selectedRows={selectedRows} setSelectedRows={setSelectedRows} handleRowSelect={handleRowSelect} items={displayItems} listData={listData} changeItems={changeItems} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} selectedRows={selectedRows} onSortSave={onSortSave} onDelete={handleDelete} />
        </>
    );
};

export default SettingsTermState;
