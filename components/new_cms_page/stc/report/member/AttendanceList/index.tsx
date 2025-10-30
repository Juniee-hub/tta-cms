'use client';

import { useState } from 'react';
import EditorArea from '@/components/new_cms/stc/feature/EditorArea';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    range: string;
    org: string;
    num: string;
}

const TITLE = `위원회 출석 명부`;

const AttendanceList = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        range: `일반`,
        org: `운영위원회(CC)`,
        num: `제00차 정기회의(YYYY-MM-DD~YYYY-MM-DD)`,
    });

    const onSearchChange = (key: keyof SearchType, value: string) => {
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
            <EditorArea />
            <TableSection />
        </>
    );
};

export default AttendanceList;
