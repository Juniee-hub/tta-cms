'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TabSection from './TabSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { TDC } from '@/constants/routes';

export interface SearchType {
    searchValue: string;
}

export type TapType = '전체' | '접수확인' | '문의답변' | '신청결과';

const MailSendingHistory = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [currentTap, setCurrentTap] = useState<TapType>('전체');
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onPageChange = (pageNumber: number) => {
        router.push(`${TDC.MAIL.SENDING_HISTORY}?page=${pageNumber}`);
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    return (
        <>
            <Title>메일 관리</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} onStartDateChange={setStartDate} onEndDateChange={setEndDate} />
            <TableSection totalCount={10} currentTap={currentTap} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default MailSendingHistory;
