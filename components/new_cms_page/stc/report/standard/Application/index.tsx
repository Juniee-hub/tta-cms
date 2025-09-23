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

const TITLE = `과제 실적용`;

const Application = () => {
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
            채택일: `YYYY-MM-DD`,
            채택회의명: `표준총회`,
            제안자: `홍길동`,
            제안자소속회사: `회사명`,
            제안일: `YYYY-MM-DD`,
            제안번호: `0000-0000`,
            국가표준여부: `아니오`,
            담당PG: `프로젝트그룹`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            채택일: `YYYY-MM-DD`,
            채택회의명: `표준총회`,
            제안자: `홍길동`,
            제안자소속회사: `회사명`,
            제안일: `YYYY-MM-DD`,
            제안번호: `0000-0000`,
            국가표준여부: `아니오`,
            담당PG: `프로젝트그룹`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            채택일: `YYYY-MM-DD`,
            채택회의명: `표준총회`,
            제안자: `홍길동`,
            제안자소속회사: `회사명`,
            제안일: `YYYY-MM-DD`,
            제안번호: `0000-0000`,
            국가표준여부: `아니오`,
            담당PG: `프로젝트그룹`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            채택일: `YYYY-MM-DD`,
            채택회의명: `표준총회`,
            제안자: `홍길동`,
            제안자소속회사: `회사명`,
            제안일: `YYYY-MM-DD`,
            제안번호: `0000-0000`,
            국가표준여부: `아니오`,
            담당PG: `프로젝트그룹`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            채택일: `YYYY-MM-DD`,
            채택회의명: `표준총회`,
            제안자: `홍길동`,
            제안자소속회사: `회사명`,
            제안일: `YYYY-MM-DD`,
            제안번호: `0000-0000`,
            국가표준여부: `아니오`,
            담당PG: `프로젝트그룹`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            채택일: `YYYY-MM-DD`,
            채택회의명: `표준총회`,
            제안자: `홍길동`,
            제안자소속회사: `회사명`,
            제안일: `YYYY-MM-DD`,
            제안번호: `0000-0000`,
            국가표준여부: `아니오`,
            담당PG: `프로젝트그룹`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            채택일: `YYYY-MM-DD`,
            채택회의명: `표준총회`,
            제안자: `홍길동`,
            제안자소속회사: `회사명`,
            제안일: `YYYY-MM-DD`,
            제안번호: `0000-0000`,
            국가표준여부: `아니오`,
            담당PG: `프로젝트그룹`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            채택일: `YYYY-MM-DD`,
            채택회의명: `표준총회`,
            제안자: `홍길동`,
            제안자소속회사: `회사명`,
            제안일: `YYYY-MM-DD`,
            제안번호: `0000-0000`,
            국가표준여부: `아니오`,
            담당PG: `프로젝트그룹`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            채택일: `YYYY-MM-DD`,
            채택회의명: `표준총회`,
            제안자: `홍길동`,
            제안자소속회사: `회사명`,
            제안일: `YYYY-MM-DD`,
            제안번호: `0000-0000`,
            국가표준여부: `아니오`,
            담당PG: `프로젝트그룹`,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0000-00',
            표준번호: `TTAS.AA-A00`,
            표준명: `표준명`,
            채택일: `YYYY-MM-DD`,
            채택회의명: `표준총회`,
            제안자: `홍길동`,
            제안자소속회사: `회사명`,
            제안일: `YYYY-MM-DD`,
            제안번호: `0000-0000`,
            국가표준여부: `아니오`,
            담당PG: `프로젝트그룹`,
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

export default Application;
