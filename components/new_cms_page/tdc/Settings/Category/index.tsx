'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import TableSection from './TableSection';

export interface SearchType {
    state: string;
    searchValue: string;
}

const SettingsCategory = () => {
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const pageSize = 20;
    const blockSize = 10;

    const { data, isLoading } = useQuery({
        // URL 파라미터 기반으로 키 구성 (객체 대신 프리미티브 사용)
        queryKey: ['categoryCode', currentPage, searchParams?.get('state') || ''],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/categoryList`);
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

    const handleDelete = async () => {
        messageApi.open({
            type: 'loading',
            content: '처리중입니다.',
            duration: 0,
            key: 'msg',
        });

        try {
            const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/categoryUpdate`;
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
                    await queryClient.invalidateQueries({ queryKey: ['categoryCode'] });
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
            <Title>카테고리 관리</Title>
            <section className="my-5 ml-2 text-[15px]">
                <li>용어사전 웹 화면 통합검색결과 “시사상식“ 탭에서 “제목별 보기“에 표시되는 카테고리.</li>
                <li>용어사전 관리도구 용어집필화면에서 대분류 “시사용어집“ 선택, 출처 카테고리에서 선택, 소분류 “용어 소분류＂에서 별도관리.</li>
            </section>
            <TableSection selectedRows={selectedRows} setSelectedRows={setSelectedRows} handleRowSelect={handleRowSelect} listData={listData} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} selectedRows={selectedRows} onDelete={handleDelete} />
        </>
    );
};

export default SettingsCategory;
