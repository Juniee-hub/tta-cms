'use client';

import { useState } from 'react';
import EditorArea from '@/components/new_cms/stc/feature/EditorArea';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    org: string;
    dateStart?: Date;
    dateEnd?: Date;
}

const TITLE = `위원회별 참석 현황`;

const CurrentParticipant = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        org: `표준총회(TA)`,
        dateStart: undefined,
        dateEnd: undefined,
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

export default CurrentParticipant;
