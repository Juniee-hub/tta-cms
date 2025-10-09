'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import TableSection from './TableSection';

export interface SearchType {
    count: string;
    searchValue: string;
}

const MailTemplateManagement = () => {
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const path = usePathname();
    const pageSize = 10;
    const blockSize = 10;

    const { data: rawData, isLoading } = useQuery({
        // ✅ 적용된 검색값과 페이지가 바뀔 때만 재요청
        queryKey: ['mail-template', currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/mail/templates`;
            const params: Record<string, string | number> = {};
            // 서버가 페이지/사이즈를 받는다면 함께 넘기세요
            params.page = currentPage;
            params.limit = pageSize;
            params.siteCode = 1000000322;

            const { data } = await axios.get(apiUrl, { params });
            return data.result;
        },
    });

    const listData = useMemo(() => {
        if (!rawData) return [];
        return rawData?.templates?.map((item: any, index: number) => ({
            ...item,
            id: item.id,
            linkText: { data: item.name, link: `${path}/detail/${item.id}` },
            registerDay: dayjs(item.createdAt).format('YYYY-MM-DD'),
            writer: item.authorId,
        }));
    }, [path, rawData]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>템플릿 관리</Title>
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={rawData?.totalCount} listData={listData} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil((rawData?.totalCount ?? 0) / pageSize)} isShow={rawData.totalCount > 0} />
        </>
    );
};

export default MailTemplateManagement;
