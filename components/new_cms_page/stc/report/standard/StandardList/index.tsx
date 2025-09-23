'use client';

import { useState } from 'react';
import EditorArea from '@/components/new_cms/stc/feature/EditorArea';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    range: string;
    dateStart?: Date;
    dateEnd?: Date;
}

const TITLE = `표준목록(국가/단체)`;

const StandardList = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        range: ``,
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
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            제개정일: `YYYY-MM-DD`,
            제개정여부: `개정`,
            폐지여부: `폐지`,
            위원회코드: `PG0000`,
            준용표준: ``,
            분야: `IMT분야`,
            '분류코드(A)': `무선통신`,
            '분류코드(S)': `지능망기술`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            제개정일: `YYYY-MM-DD`,
            제개정여부: `개정`,
            폐지여부: `폐지`,
            위원회코드: `PG0000`,
            준용표준: ``,
            분야: `IMT분야`,
            '분류코드(A)': `무선통신`,
            '분류코드(S)': `지능망기술`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            제개정일: `YYYY-MM-DD`,
            제개정여부: `개정`,
            폐지여부: `폐지`,
            위원회코드: `PG0000`,
            준용표준: ``,
            분야: `IMT분야`,
            '분류코드(A)': `무선통신`,
            '분류코드(S)': `지능망기술`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            제개정일: `YYYY-MM-DD`,
            제개정여부: `개정`,
            폐지여부: `폐지`,
            위원회코드: `PG0000`,
            준용표준: ``,
            분야: `IMT분야`,
            '분류코드(A)': `무선통신`,
            '분류코드(S)': `지능망기술`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            제개정일: `YYYY-MM-DD`,
            제개정여부: `개정`,
            폐지여부: `폐지`,
            위원회코드: `PG0000`,
            준용표준: ``,
            분야: `IMT분야`,
            '분류코드(A)': `무선통신`,
            '분류코드(S)': `지능망기술`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            제개정일: `YYYY-MM-DD`,
            제개정여부: `개정`,
            폐지여부: `폐지`,
            위원회코드: `PG0000`,
            준용표준: `준용표준명`,
            분야: `IMT분야`,
            '분류코드(A)': `무선통신`,
            '분류코드(S)': `지능망기술`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            제개정일: `YYYY-MM-DD`,
            제개정여부: `개정`,
            폐지여부: `폐지`,
            위원회코드: `PG0000`,
            준용표준: ``,
            분야: `IMT분야`,
            '분류코드(A)': `무선통신`,
            '분류코드(S)': `지능망기술`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            제개정일: `YYYY-MM-DD`,
            제개정여부: `개정`,
            폐지여부: `폐지`,
            위원회코드: `PG0000`,
            준용표준: ``,
            분야: `IMT분야`,
            '분류코드(A)': `무선통신`,
            '분류코드(S)': `지능망기술`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            제개정일: `YYYY-MM-DD`,
            제개정여부: `개정`,
            폐지여부: `폐지`,
            위원회코드: `PG0000`,
            준용표준: ``,
            분야: `IMT분야`,
            '분류코드(A)': `무선통신`,
            '분류코드(S)': `지능망기술`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            제개정일: `YYYY-MM-DD`,
            제개정여부: `개정`,
            폐지여부: `폐지`,
            위원회코드: `PG0000`,
            준용표준: ``,
            분야: `IMT분야`,
            '분류코드(A)': `무선통신`,
            '분류코드(S)': `지능망기술`,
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

export default StandardList;
