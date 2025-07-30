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
import { ceil } from 'lodash';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    searchValue: string;
}

const TechnologiesTaskProgress = () => {
    const path = usePathname();
    // console.log('path: ',path); // path: /apps/3GPP/technologies/task-progress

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
            // console.log('returnData: ', returnData);
            return returnData.data.data.projectList;
        },
    });

    const transformedData = useMemo(() => {
        if (!rawData || !rawData.content) return [];

        return rawData.content.map((item: any) => ({
            ...item, // TODO : Question 왜 ... 연산자를 사용하는지?
            id: item.rowNum, // 테이블에서 PK가 projectSeq인데 rowNum을 id로 쓰는 이유가 있는지?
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

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        console.log(searchState);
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

export default TechnologiesTaskProgress;
