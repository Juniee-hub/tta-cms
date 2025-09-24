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

const TITLE = `위원회 회의관련 자료 등록 현황`;

const CurrentDocs = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        org: ``,
        dateStart: undefined,
        dateEnd: undefined,
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };
    const mockData = [
        {
            위원회코드: 'PG000',
            회의일: 'YYYY-MM-DD',
            차수: '000',
            회의등록일: 'YYYY-MM-DD',
            '개최안내(No)': 'N',
            '회의순서(Ag)': `Y`,
            '회의록(Mn)': `N`,
            참석자입력: 'N',
        },
        {
            위원회코드: 'PG000',
            회의일: 'YYYY-MM-DD',
            차수: '000',
            회의등록일: 'YYYY-MM-DD',
            '개최안내(No)': 'N',
            '회의순서(Ag)': `Y`,
            '회의록(Mn)': `N`,
            참석자입력: 'N',
        },
        {
            위원회코드: 'PG000',
            회의일: 'YYYY-MM-DD',
            차수: '000',
            회의등록일: 'YYYY-MM-DD',
            '개최안내(No)': 'N',
            '회의순서(Ag)': `Y`,
            '회의록(Mn)': `N`,
            참석자입력: 'N',
        },
        {
            위원회코드: 'PG000',
            회의일: 'YYYY-MM-DD',
            차수: '000',
            회의등록일: 'YYYY-MM-DD',
            '개최안내(No)': 'N',
            '회의순서(Ag)': `Y`,
            '회의록(Mn)': `N`,
            참석자입력: 'N',
        },
        {
            위원회코드: 'PG000',
            회의일: 'YYYY-MM-DD',
            차수: '000',
            회의등록일: 'YYYY-MM-DD',
            '개최안내(No)': 'N',
            '회의순서(Ag)': `Y`,
            '회의록(Mn)': `N`,
            참석자입력: 'N',
        },
        {
            위원회코드: 'PG000',
            회의일: 'YYYY-MM-DD',
            차수: '000',
            회의등록일: 'YYYY-MM-DD',
            '개최안내(No)': 'N',
            '회의순서(Ag)': `Y`,
            '회의록(Mn)': `N`,
            참석자입력: 'N',
        },
        {
            위원회코드: 'PG000',
            회의일: 'YYYY-MM-DD',
            차수: '000',
            회의등록일: 'YYYY-MM-DD',
            '개최안내(No)': 'N',
            '회의순서(Ag)': `Y`,
            '회의록(Mn)': `N`,
            참석자입력: 'N',
        },
        {
            위원회코드: 'PG000',
            회의일: 'YYYY-MM-DD',
            차수: '000',
            회의등록일: 'YYYY-MM-DD',
            '개최안내(No)': 'N',
            '회의순서(Ag)': `Y`,
            '회의록(Mn)': `N`,
            참석자입력: 'N',
        },
        {
            위원회코드: 'PG000',
            회의일: 'YYYY-MM-DD',
            차수: '000',
            회의등록일: 'YYYY-MM-DD',
            '개최안내(No)': 'N',
            '회의순서(Ag)': `Y`,
            '회의록(Mn)': `N`,
            참석자입력: 'N',
        },
        {
            위원회코드: 'PG000',
            회의일: 'YYYY-MM-DD',
            차수: '000',
            회의등록일: 'YYYY-MM-DD',
            '개최안내(No)': 'N',
            '회의순서(Ag)': `Y`,
            '회의록(Mn)': `N`,
            참석자입력: 'N',
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));
    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <EditorArea />
            <TableSection mockData={mockDataWithId} />
        </>
    );
};

export default CurrentDocs;
