'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection, { FormValues } from './SearchSection';
import TableInfoSection from './TableInfoSection';
import TableSection from './TableSection';

const ManageCurrentSituationList = () => {
    // 검색 조건을 state로 관리
    const [search, setSearch] = useState<Partial<FormValues> | null>(null);
    const usePath = usePathname();
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const pageSize = 10;
    const blockSize = 10;
    const router = useRouter();

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['participation', search, currentPage],
        queryFn: async () => {
            try {
                const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/participant`, {
                    params: {
                        ...search,
                    },
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    withCredentials: true,
                });
                return data.result;
            } catch (error) {
                console.error(error);
                return null;
            }
        },
    });

    const listData = useMemo(() => {
        if (!rawData) return [];
        return rawData.participants.map((item, idx) => {
            return {
                idx: rawData.totalCount - (blockSize * (currentPage - 1) + idx),
                linkText: { data: item.name, link: `${usePath.replace('list', 'detail')}/${item.id}` },
                url: item.url,
                representative: item.representative,
                liaisonPractitioner: item.contactName,
                phone: item.contactTel,
                email: item.email,
                participationClassification: item.participationType,
                companyClassification: '일반업체',
                accountNumber: item.numOfShare,
                datePaymentMembershipFees: dayjs(item.paidDate).format('YYYY-MM-DD'),
                status: item.status,
            };
        });
    }, [currentPage, rawData]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSubmit = useCallback((values: FormValues) => {
        // 빈 값 제거
        const cleaned = Object.fromEntries(Object.entries(values).filter(([_, v]) => v !== '' && v != null)) as Partial<FormValues>;

        setSearch(cleaned);
    }, []);

    const onPageChange = (pageNumber: number) => {
        router.push(`${usePath}?page=${pageNumber}`);
    };

    if (isLoading || !rawData)
        return (
            <>
                <LoadingDialog isLoading={true} />
            </>
        );

    return (
        <>
            <Title>사업참가자 현황</Title>
            <SearchSection onSubmit={onSubmit} />
            <TableInfoSection />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={rawData.totalCount} listData={listData} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={ceil(rawData.totalCount / pageSize)} />
        </>
    );
};

export default ManageCurrentSituationList;
