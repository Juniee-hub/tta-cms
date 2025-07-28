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

export interface SearchType {
    searchValue: string;
}

const TechnologiesOngoingProject = () => {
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
        queryKey: ['ongoing-projects', searchParams?.get('page'), submittedKeyword],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/ongoing-projects`;
            const returnData = await axios.get(apiUrl, {
                params: {
                    page: currentPage ? currentPage - 1 : 0,
                    size: pageSize,
                    sort: 'releaseDate,desc',
                    ...(searchState.searchValue && { keyword: searchState.searchValue }),
                    rtType: 'R',
                },
            });
            return returnData.data.data.projectList;
        },
    });

    // 변환된 데이터: select 기능을 useMemo로 대체
    const transformedData = useMemo(() => {
        if (!rawData || !rawData.content) return [];

        return rawData.content.map((item: any, index: number) => ({
            ...item,
            id: rawData.totalElements - (currentPage - 1) * pageSize - index,
            projectSeq: item.projectSeq,
            title: item.projectName,
            order: item.exposureSeq,
            // category: item.releaseNameList.join('\n'),
            useStatus: item.isUsed === 'Y' ? '사용' : '미사용',
            registerDate: dayjs(item.createdDate).format('YYYY-MM-DD HH:mm:ss'),
        }));
    }, [currentPage, rawData]);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // 검색 기능 추가
    const onSubmit = () => {
        setSubmittedKeyword(searchState.searchValue);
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
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(rawData.totalElements / pageSize)} />
        </>
    );
};

export default TechnologiesOngoingProject;
