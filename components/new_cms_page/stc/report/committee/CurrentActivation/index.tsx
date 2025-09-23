'use client';

import { useState } from 'react';
import EditorArea from '@/components/new_cms/stc/feature/EditorArea';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    org: string;
    group: string;
    dateStart?: Date;
    dateEnd?: Date;
}

const TITLE = `전체 위원회 회의 활동 현황`;

const YearlyCurrent = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        org: ``,
        group: ``,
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
            위원회명: `위원회명`,
            위원회코드: 'TA',
            회의시작일: 'YYYY-MM-DD',
            회의종료일: 'YYYY-MM-DD',
            차수: '000',
            회의장소: 'TTA 회의실',
            안건: '운영규정 개정, 단체 표준작성지침 개정 검토 등',
            '참여인원/총인원': '아니오',
            참석률: `00`,
        },
        {
            위원회명: `위원회명`,
            위원회코드: 'CC',
            회의시작일: 'YYYY-MM-DD',
            회의종료일: 'YYYY-MM-DD',
            차수: '000',
            회의장소: 'TTA 회의실',
            안건: '운영규정 개정, 단체 표준작성지침 개정 검토 등',
            '참여인원/총인원': '아니오',
            참석률: `00`,
        },
        {
            위원회명: `위원회명`,
            위원회코드: 'PCG',
            회의시작일: 'YYYY-MM-DD',
            회의종료일: 'YYYY-MM-DD',
            차수: '000',
            회의장소: 'TTA 회의실',
            안건: '운영규정 개정, 단체 표준작성지침 개정 검토 등',
            '참여인원/총인원': '아니오',
            참석률: `00`,
        },
        {
            위원회명: `위원회명`,
            위원회코드: 'SPC.',
            회의시작일: 'YYYY-MM-DD',
            회의종료일: 'YYYY-MM-DD',
            차수: '000',
            회의장소: 'TTA 회의실',
            안건: '운영규정 개정, 단체 표준작성지침 개정 검토 등',
            '참여인원/총인원': '아니오',
            참석률: `00`,
        },
        {
            위원회명: `위원회명`,
            위원회코드: 'WGSPC3',
            회의시작일: 'YYYY-MM-DD',
            회의종료일: 'YYYY-MM-DD',
            차수: '000',
            회의장소: 'TTA 회의실',
            안건: '운영규정 개정, 단체 표준작성지침 개정 검토 등',
            '참여인원/총인원': '아니오',
            참석률: `00`,
        },
        {
            위원회명: `위원회명`,
            위원회코드: 'WGSPC5',
            회의시작일: 'YYYY-MM-DD',
            회의종료일: 'YYYY-MM-DD',
            차수: '000',
            회의장소: 'TTA 회의실',
            안건: '운영규정 개정, 단체 표준작성지침 개정 검토 등',
            '참여인원/총인원': '아니오',
            참석률: `00`,
        },
        {
            위원회명: `위원회명`,
            위원회코드: 'PCG',
            회의시작일: 'YYYY-MM-DD',
            회의종료일: 'YYYY-MM-DD',
            차수: '000',
            회의장소: 'TTA 회의실',
            안건: '운영규정 개정, 단체 표준작성지침 개정 검토 등',
            '참여인원/총인원': '아니오',
            참석률: `00`,
        },
        {
            위원회명: `위원회명`,
            위원회코드: 'SPC.',
            회의시작일: 'YYYY-MM-DD',
            회의종료일: 'YYYY-MM-DD',
            차수: '000',
            회의장소: 'TTA 회의실',
            안건: '운영규정 개정, 단체 표준작성지침 개정 검토 등',
            '참여인원/총인원': '아니오',
            참석률: `00`,
        },
        {
            위원회명: `위원회명`,
            위원회코드: 'WGSPC3',
            회의시작일: 'YYYY-MM-DD',
            회의종료일: 'YYYY-MM-DD',
            차수: '000',
            회의장소: 'TTA 회의실',
            안건: '운영규정 개정, 단체 표준작성지침 개정 검토 등',
            '참여인원/총인원': '아니오',
            참석률: `00`,
        },
        {
            위원회명: `위원회명`,
            위원회코드: 'WGSPC5',
            회의시작일: 'YYYY-MM-DD',
            회의종료일: 'YYYY-MM-DD',
            차수: '000',
            회의장소: 'TTA 회의실',
            안건: '운영규정 개정, 단체 표준작성지침 개정 검토 등',
            '참여인원/총인원': '아니오',
            참석률: `00`,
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

export default YearlyCurrent;
