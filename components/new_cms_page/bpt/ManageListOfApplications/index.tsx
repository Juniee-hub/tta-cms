'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import _, { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    range: string;
}

const ManageListOfApplications = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        range: ``,
    });
    const path = usePathname();
    // 페이지 사이즈는 "제출된 값" 기준
    const pageSize = 10;
    const blockSize = 10;
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['participant-form', searchState.range, currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/participant-form`;
            const params = {
                ...(!_.isEmpty(searchState.range) && { q: searchState.range }),
            };
            const { data } = await axios.get(apiUrl, { params });
            return data.result;
        },
    });

    const listData = useMemo(() => {
        if (!rawData) return [];
        return rawData.forms.map((form: any, index: number) => {
            return {
                ...form,
                id: rawData.totalCount - pageSize * (currentPage - 1) - index,
                link: { data: form.korName, link: `${path}/application/${form.id}` },
                // link: { data: form.korName, link: `${path}/application/${rawData.totalCount - pageSize * (currentPage - 1) - index}` },
                participationClassification: form.participationType,
                dateApplication: 'YYYY-MM-DD',
            };
        });
    }, [currentPage, path, rawData]);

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
    const onSubmit = () => {};

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading || !rawData) {
        return <LoadingDialog isLoading={true} />;
    }

    return (
        <>
            <Title>회원사 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={rawData?.totalCount ?? 0} listData={listData ?? []} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil((rawData?.totalCount ?? 0) / pageSize)} />
        </>
    );
};

export default ManageListOfApplications;
