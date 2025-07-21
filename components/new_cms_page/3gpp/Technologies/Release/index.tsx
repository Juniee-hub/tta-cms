'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import dayjs from 'dayjs';
import { ceil } from 'lodash';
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

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['technologies', 'release', searchParams?.get('page')],
        queryFn: async () => {
            //TODO: API 서버로 주소 변경
            // const apiUrl = ${process.env.NEXT_PUBLIC_3GPP_API_URL}/releases;
            const apiUrl = `/api/v1/cms/releases`;
            const returnData = await axios.get(apiUrl, {
                params: {
                    page: currentPage ? currentPage - 1 : 0,
                    size: 10,
                    sort: 'releaseDate,desc',
                    keyword: searchState.searchValue,
                },
            });
            return returnData.data.data.releaseList;
        },
    });

    // 변환된 데이터: select 기능을 useMemo로 대체
    const transformedData = useMemo(() => {
        if (!rawData || !rawData.content) return [];

        return rawData.content.map((item: any, index: number) => ({
            ...item,
            id: rawData.totalElements - index,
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

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading)
        return (
            <>
                <LoadingDialog isLoading={true} />
            </>
        );

    return (
        <>
            <Title>Technologies</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={rawData.totalElements} listData={transformedData} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={pageSize} totalCount={ceil(rawData.totalElements / pageSize)} />
        </>
    );
};

export default TechnologiesRelease;
