'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import SubTitle from '@/components/ui/new-cms/SubTitle';

export interface SearchType {
    option: string;
    value: string;
}

const NotificationCenterPressRelease = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        value: '',
        option: '전체',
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
        router.push(`${ISO.NOTIFICATION_CENTER.PRESS_RELEASE}?page=${pageNumber}`);
    };

    return (
        <>
            <SubTitle className="text-[15px]">보도자료/행사</SubTitle>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default NotificationCenterPressRelease;
