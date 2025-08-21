'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';

export interface SearchType {
    searchValue: string;
}

const MailSenderSentHistory = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [date, setDate] = useState<{
        startDate: Date | null;
        endDate: Date | null;
    }>({
        startDate: null,
        endDate: null,
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.MAIL_SENDER.SENT_HISTORY}?page=${pageNumber}`);
    };

    return (
        <>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} setDate={setDate} />
            <TableSection totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default MailSenderSentHistory;
