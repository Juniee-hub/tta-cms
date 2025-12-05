'use client';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

export interface SearchType {
    hiddenStatisticDateRangeStart?: Date;
    hiddenStatisticDateRangeEnd?: Date;
    hiddenProposalDraftRange: string;
    hiddenProposalDraftAllowOverlap: string;
    hiddenStatisticDateRange: string;
    statisticSort: string;
    statisticDateRangeSort: string;
    hiddenOnlyStatisticRange?: boolean;
    hiddenRevised?: string;
}

const TITLE = `표준통계`;

const defaultState: SearchType = {
    hiddenStatisticDateRangeStart: undefined,
    hiddenStatisticDateRangeEnd: undefined,
    hiddenProposalDraftRange: '외부',
    hiddenProposalDraftAllowOverlap: '중복제외',
    hiddenStatisticDateRange: '정보통신단체표준',
    statisticSort: '표준다운로드현황',
    statisticDateRangeSort: '통계구분(분류체계별)',
    hiddenOnlyStatisticRange: false,
    hiddenRevised: '전체',
};

const StandardStatistics = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [searchState, setSearchState] = useState<SearchType>(defaultState);

    useEffect(() => {
        const params: any = {};
        for (const [key, value] of Array.from(searchParams.entries())) {
            if (value === 'true') params[key] = true;
            else if (value === 'false') params[key] = false;
            else params[key] = value;
        }

        if (searchParams.toString() === '') {
            const query = new URLSearchParams(Object.fromEntries(Object.entries(defaultState).map(([k, v]) => [k, String(v ?? '')])));
            router.replace(`?${query.toString()}`);
        } else {
            setSearchState((prev) => ({ ...prev, ...params }));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const query = new URLSearchParams(Object.fromEntries(Object.entries(searchState).map(([k, v]) => [k, String(v ?? '')])));
        router.replace(`?${query.toString()}`);
    }, [searchState, router]);


    const {
        data: standardStatisticsApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard', 'standard-statistics', 'selectDownloadType', searchState],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/standard-statistics/selectDownloadType`;
            const response = await axios.post(apiUrl);
            return response.data;
        },
    });

    console.log(standardStatisticsApiResponse)
    const onSearchChange = (key: keyof SearchType, value: any) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection searchState={searchState} />
        </>
    );
};

export default StandardStatistics;
