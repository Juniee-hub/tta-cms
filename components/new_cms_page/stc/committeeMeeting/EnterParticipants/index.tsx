'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    org: string;
    year: string;
}


interface SearchParamsStateType {
    year?: string
    commitCode?: string
}

interface TableDataType {
    totalCount: number
}

const TITLE = `참가자입력`;

const EnterParticipants = () => {
    let pageSize = 10;
    const [searchState, setSearchState] = useState<SearchType>({
        org: `위원회선택`,
        year: `YYYY년도 회의`,
    });


    const [searchParamsState, setSearchParamsState] = useState<SearchParamsStateType>({
        year: '2025'
    })

    const [tableData, setTableData] = useState<TableDataType>({
        totalCount: 10,
    });

    const onSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
        setSearchParamsState({
            year: searchState.year,
            commitCode: searchState.org
        })

        refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/committeeMeeting/enterParticipants?page=${pageNumber}`);
    };

    function onMoveDetail() {
        router.push('/stc/committeeMeeting/enterParticipants/detail');
    }


    // table api 호출
    const {
        data: mettingList,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['meeting', 'participant-registration', 'list', { ...searchParamsState }],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/meeting/participant-registration/list`;
            const response = await axios.post(apiUrl, {
                currentPage,
                pageSize,
                ...searchParamsState
            });


            setTableData({
                totalCount: response.data.body.totalCnt
            })

            return response.data;
        },
        select: (data) => data.body.list.map((item) => ({
            ...item,
            period: `${item.meetingSdate}~${item.meetingEdate}`,
            // 참석자수 (참석/총원)
            count: `(${item.joinCnt}/${item.totCnt})`,
            commitCode: searchParamsState.commitCode,
            year: searchParamsState?.year,
            id: item.rn
        })),
    });


    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection mockData={mettingList ?? []} totalCount={tableData.totalCount} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={pageSize} totalCount={Math.ceil(tableData.totalCount / pageSize)} />
        </>
    );
};

export default EnterParticipants;
