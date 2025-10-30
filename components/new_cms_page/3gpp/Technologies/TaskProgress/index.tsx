'use client';

import { useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import dayjs from 'dayjs';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    searchValue: string;
}

const TechnologiesTaskProgress = () => {
    const path = usePathname();

    const pageSize = 10;
    const blockSize = 10; // page 최대 표시 개수

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [submittedKeyword, setSubmittedKeyword] = useState('');

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['task-progress', searchParams?.get('page'), submittedKeyword],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/ongoing-projects`;
            const returnData = await axios.get(apiUrl, {
                params: {
                    page: currentPage ? currentPage - 1 : 0,
                    size: pageSize,
                    sort: 'releaseDate,desc',
                    ...(searchState.searchValue && { keyword: searchState.searchValue }),
                    rtType: 'T',
                },
            });
            return returnData.data.data.projectList;
        },
    });

    const transformedData = useMemo(() => {
        if (!rawData || !rawData.content) return [];

        return rawData.content.map((item: any) => ({
            ...item,
            id: item.rowNum,
            projectSeq: item.projectSeq,
            title: item.projectName,
            order: item.exposureSeq,
            useStatus: item.isUsed === 'Y' ? '사용' : '미사용',
            registerDate: dayjs(item.createdDate).format('YYYY-MM-DD HH:mm:ss'),
        }));
    }, [rawData]);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onSubmit = () => {
        setSubmittedKeyword(searchState.searchValue);
        const keywordQuery = searchState.searchValue ? `&keyword=${encodeURIComponent(searchState.searchValue)}` : "";
        const newUrl = `${path}?page=1${keywordQuery}`;
        router.push(newUrl);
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

export default TechnologiesTaskProgress;
