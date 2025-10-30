'use client';

import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { ceil } from 'lodash';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

type Status = 'DEL' | 'SEL' | 'NEW';
type StatusKor = '삭제' | '제안' | '신규';
type StatusKorWithAll = StatusKor | '전체';

const transStatusKor = (state: Status) => {
    switch (state) {
        case 'DEL':
            return '삭제';
        case 'SEL':
            return '제안';
        case 'NEW':
            return '신규';
        default:
            return '상태';
    }
};

const transStatusEng = (state: StatusKorWithAll | undefined) => {
    // '전체' 또는 undefined -> 필터 미전송
    switch (state) {
        case '삭제':
            return 'DEL';
        case '제안':
            return 'SEL';
        case '신규':
            return 'NEW';
        default:
            return undefined;
    }
};

export interface SearchType {
    state: StatusKorWithAll;
    searchValue: string;
}

const TermDiscover = () => {
    // 입력 상태: 사용자가 UI에서 타이핑/선택 중인 값
    const [searchState, setSearchState] = useState<SearchType>({
        state: '전체',
        searchValue: '',
    });
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    // 적용 상태: "검색" 버튼 클릭 시에만 이 값으로 조회
    const [applied, setApplied] = useState<{
        state: StatusKorWithAll;
        searchValue: string;
        startDate: Date | null;
        endDate: Date | null;
    }>({
        state: '전체',
        searchValue: '',
        startDate: null,
        endDate: null,
    });

    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const pageSize = 20;
    const blockSize = 10;

    const { data, isLoading } = useQuery({
        // 입력 상태가 아니라 "적용 상태"와 페이지에만 의존
        queryKey: ['termFindList', currentPage, applied],
        queryFn: async () => {
            const params: Record<string, any> = {
                page: currentPage,
                size: pageSize,
            };

            const schStatus = transStatusEng(applied.state);
            if (schStatus) params.schStatus = schStatus;

            if (applied.searchValue?.trim()) {
                params.schKeyword = applied.searchValue.trim();
            }

            if (applied.startDate) {
                params.schDateSrt = dayjs(applied.startDate).format('YYYY-MM-DD');
            }
            if (applied.endDate) {
                params.schDateEnd = dayjs(applied.endDate).format('YYYY-MM-DD');
            }

            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/discovery/list`, { params });
            return data.result;
        },
    });

    const listData = useMemo(() => {
        if (!data) return [];
        return data?.items.map((item: any, index: number) => {
            return {
                ...item,
                idx: data.pagination.totalCount - ((currentPage - 1) * pageSize + index),
                id: item.discId,
                title: item.newWord,
                content: item.contents,
                discoverDate: item.deleteDate ? dayjs(item.deleteDate).format('YYYY-MM-DD') : '-',
                count: item.exmpCnt,
                state: transStatusKor(item.status as Status),
            };
        });
    }, [currentPage, data]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value as any,
        }));
    };

    // "검색" 버튼 클릭 시에만 적용 상태를 갱신 → 첫 페이지로 이동
    const onSubmit = () => {
        setApplied({
            state: searchState.state,
            searchValue: searchState.searchValue,
            startDate,
            endDate,
        });
        // 새 검색이면 페이지를 1로 리셋
        router.push(`?page=1`);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`?page=${pageNumber}`);
    };

    if (isLoading)
        return (
            <div className="flex h-screen items-center justify-center">
                <div className="h-32 w-32 animate-spin rounded-full border-b-2 border-t-2 border-blue-500"></div>
            </div>
        );

    return (
        <>
            <Title>용어 발굴</Title>

            <SearchSection
                searchState={searchState}
                onSearchChange={handleSearchChange}
                onStartDateChange={setStartDate}
                onEndDateChange={setEndDate}
                startDate={startDate}
                endDate={endDate}
                onSubmit={onSubmit}
            />

            <TableSection totalCount={data.pagination.totalCount} selectedRows={selectedRows} setSelectedRows={setSelectedRows} handleRowSelect={handleRowSelect} listData={listData} />

            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(data.pagination.totalCount / pageSize)} selectedRows={selectedRows} />
        </>
    );
};

export default TermDiscover;
