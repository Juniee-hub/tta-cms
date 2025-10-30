'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    searchValue: string;
}

const TechnologiesRelease = () => {
    const path = usePathname();

    const pageSize = 10;
    const blockSize = 10;

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [submittedKeyword, setSubmittedKeyword] = useState('');

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['technologies', 'release', searchParams?.get('page'), submittedKeyword],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/releases`;
            const returnData = await axios.get(apiUrl, {
                params: {
                    page: currentPage ? currentPage - 1 : 0,
                    size: pageSize,
                    sort: 'releaseDate,desc',
                    keyword: searchState.searchValue,
                },
            });
            return returnData.data.data.releaseList;
        },
    });

    const transformedData = useMemo(() => {
        if (!rawData || !rawData.content) return [];

        return rawData.content.map((item: any) => ({
            ...item,
            id: item.rowNum,
            title: item.releaseName,
            registerDate: dayjs(item.createdDate).format('YYYY-MM-DD HH:mm:ss'),
        }));
    }, [rawData]);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // 검색 기능 추가
    const onSubmit = () => {
        setSubmittedKeyword(searchState.searchValue);
        const keywordQuery = searchState.searchValue ? `&keyword=${encodeURIComponent(searchState.searchValue)}` : "";
        const newUrl = `${path}?page=1${keywordQuery}`;

        router.push(newUrl)
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>Technologies</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={rawData?.totalElements} listData={transformedData} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={rawData?.totalPages} />
        </>
    );
};

export default TechnologiesRelease;
