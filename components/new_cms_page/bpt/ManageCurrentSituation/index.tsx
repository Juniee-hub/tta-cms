'use client';

import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    range: string;
    year: string;
    searchValue: string;
}

const ManageCurrentSituation = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        range: `전체 회원사`,
        year: `YYYY년`,
        searchValue: '',
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        //console.log(searchState);
    };

    return (
        <>
            <Title>사업참가자 현황</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection />
        </>
    );
};

export default ManageCurrentSituation;
