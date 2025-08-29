'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import _, { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    searchValue: string;
}

const ManagePaymentManagement = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: ``,
    });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const path = usePathname();
    const pageSize = 10;
    const blockSize = 10;

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['contributions', searchState.searchValue, currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/contributions`;
            const params = {
                ...(!_.isEmpty(searchState.searchValue) && { q: searchState.searchValue }),
            };
            const { data } = await axios.get(apiUrl, { params });
            return data.result;
        },
    });

    const listData = useMemo(() => {
        if (!rawData) return [];
        return rawData.participants.map((item: any, index: number) => {
            return {
                ...item,
                id: rawData.totalCount - pageSize * (currentPage - 1) - index,
                link: { data: item.name, link: `${path}/detail/${rawData.totalCount - pageSize * (currentPage - 1) - index}` },
                participationClassification: item.participationType,
                datePaymentMembershipFee: dayjs(item.datePaymentMembershipFee).format('YYYY-MM-DD'),
                termOfValidity: 'YYYY-MM-DD',
                accountNumber: item.numOfShare,
            };
        });
    }, [currentPage, path, rawData]);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        if (currentPage !== 1) {
            router.push(`${path}?page=1`);
        } else {
            // 같은 페이지면 react-query 재평가만 필요 -> searchState가 이미 바뀌어 refetch 됨
            // 별도 처리 불필요
        }
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading || !rawData) {
        return <LoadingDialog isLoading={true} />;
    }

    return (
        <>
            <Title>납입관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={rawData?.totalCount ?? 0} listData={listData ?? []} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil((rawData?.totalCount ?? 0) / pageSize)} />
        </>
    );
};

export default ManagePaymentManagement;
