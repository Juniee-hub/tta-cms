'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { ceil } from 'lodash';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import BottomSection from './BottomSection';
import TableSection from './TableSection';

export interface SearchType {
    state: string;
    searchValue: string;
}

const Template = () => {
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const pageSize = 20;
    const blockSize = 10;

    const { data, isLoading } = useQuery({
        // 입력 상태가 아니라 "적용 상태"와 페이지에만 의존
        queryKey: ['inquiryTemplate', currentPage],
        queryFn: async () => {
            const params: Record<string, any> = {
                page: currentPage,
                size: pageSize,
            };
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/inquiry/template/list`, { params });
            return data.result;
        },
    });
    const listData = useMemo(() => {
        if (!data) return [];
        return data?.items.map((item: any, index: number) => {
            return {
                ...item,
                idx: data.pagination.totalCount - ((currentPage - 1) * pageSize + index),
                id: item.templateId,
                title: item.templateTitle,
            };
        });
    }, [currentPage, data]);

    const onPageChange = (pageNumber: number) => {
        router.push(`?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>템플릿</Title>
            <TableSection listData={listData} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(data.pagination.totalCount / pageSize)} />
        </>
    );
};

export default Template;
