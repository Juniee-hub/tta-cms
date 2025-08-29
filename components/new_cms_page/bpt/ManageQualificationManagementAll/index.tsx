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
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import TabSection from './TabSection';

export interface SearchType {
    range: string;
    date: string; // 'YYYY-MM-DD'
}

const ManageQualificationManagementAll = () => {
    // 입력 중인 값(초안)
    const [searchState, setSearchState] = useState<SearchType>({
        range: '',
        date: '',
    });
    // 실제로 검색에 쓰일 값(적용된 값)
    const [appliedSearch, setAppliedSearch] = useState<SearchType>({
        range: '',
        date: '',
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({ ...prev, [key]: value }));
    };

    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('all');
    const path = usePathname();
    const pageSize = 10;
    const blockSize = 10;

    const { data: rawData, isLoading } = useQuery({
        // ✅ 적용된 검색값과 페이지가 바뀔 때만 재요청
        queryKey: ['participant-status', appliedSearch, currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/participant-status`;
            const params: Record<string, string | number> = {};
            if (appliedSearch.range) params.filter = appliedSearch.range;
            if (appliedSearch.date) params.date = appliedSearch.date;
            // 서버가 페이지/사이즈를 받는다면 함께 넘기세요
            params.page = currentPage;
            params.size = pageSize;

            const { data } = await axios.get(apiUrl, { params });
            return data.result;
        },
        // keepPreviousData: true,
    });

    const listData = useMemo(() => {
        if (!rawData) return [];
        return rawData.items.map((item: any, index: number) => ({
            ...item,
            id: rawData.totalCount - pageSize * (currentPage - 1) - index,
            participationClassification: item.participationType,
            datePaymentMembershipFee: dayjs(item.paidDate).format('YYYY-MM-DD'),
            termOfValidity: 'YYYY-MM-DD',
            accountNumber: item.numOfShare,
            link: { link: `${path}/detail/${item.id}`, data: item.name },
            url: item.homepage,
            qualification: '유효회원(YYYY-MM-DD)',
            subscriptionClassification: '-',
        }));
    }, [currentPage, path, rawData]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // ✅ 검색 버튼을 눌렀을 때만 적용 상태로 복사 → refetch 발생
    const onSubmit = () => {
        setAppliedSearch(searchState);
        // 검색 시 첫 페이지로 이동하고 싶다면:
        if (currentPage !== 1) router.push(`${path}?page=1`);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>자격관리</Title>
            <TabSection activeTab={activeTab} setActiveTab={setActiveTab} />
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={rawData?.totalCount ?? 0} listData={listData ?? []} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil((rawData?.totalCount ?? 0) / pageSize)} />
        </>
    );
};

export default ManageQualificationManagementAll;
