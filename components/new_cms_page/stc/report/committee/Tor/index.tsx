'use client';

import { useState } from 'react';
import EditorArea from '@/components/new_cms/stc/feature/EditorArea';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    dateStart?: Date;
    dateEnd?: Date;
}

const TITLE = `위원회 ToR`;

const Tor = () => {
    const [searchState, setSearchState] = useState<SearchType>({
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
            위원회명: `표준총회`,
            위원회코드: 'TA',
            '국문 ToR': '1. 표준의 제정/개정/폐지(이하 “제정 등” 이라 한다.)에 관한 사항의 심의/의결',
            '영문 ToR': '(1) Review and resolve any matters related to the establishment etc. of the Standard;',
        },
        {
            위원회명: `운영위원회`,
            위원회코드: 'CC',
            '국문 ToR': '1. 표준의 제정/개정/폐지(이하 “제정 등” 이라 한다.)에 관한 사항의 심의/의결',
            '영문 ToR': '(1) Review and resolve any matters related to the establishment etc. of the Standard;',
        },
        {
            위원회명: `프로젝트조정위원회`,
            위원회코드: 'PCG',
            '국문 ToR': '1. 표준의 제정/개정/폐지(이하 “제정 등” 이라 한다.)에 관한 사항의 심의/의결',
            '영문 ToR': '(1) Review and resolve any matters related to the establishment etc. of the Standard;',
        },
        {
            위원회명: `전략계획위원회`,
            위원회코드: 'SPC.',
            '국문 ToR': '1. 표준의 제정/개정/폐지(이하 “제정 등” 이라 한다.)에 관한 사항의 심의/의결',
            '영문 ToR': '(1) Review and resolve any matters related to the establishment etc. of the Standard;',
        },
        {
            위원회명: `IPR 전문위원회`,
            위원회코드: 'WGSPC3',
            '국문 ToR': '1. 표준의 제정/개정/폐지(이하 “제정 등” 이라 한다.)에 관한 사항의 심의/의결',
            '영문 ToR': '(1) Review and resolve any matters related to the establishment etc. of the Standard;',
        },
        {
            위원회명: `작업방법 전문위원회`,
            위원회코드: 'WGSPC5',
            '국문 ToR': '1. 표준의 제정/개정/폐지(이하 “제정 등” 이라 한다.)에 관한 사항의 심의/의결',
            '영문 ToR': '(1) Review and resolve any matters related to the establishment etc. of the Standard;',
        },
        {
            위원회명: `RCS 연동 실무반`,
            위원회코드: 'WG11051',
            '국문 ToR': '1. 표준의 제정/개정/폐지(이하 “제정 등” 이라 한다.)에 관한 사항의 심의/의결',
            '영문 ToR': '(1) Review and resolve any matters related to the establishment etc. of the Standard;',
        },
        {
            위원회명: `표준총회`,
            위원회코드: 'TA',
            '국문 ToR': '1. 표준의 제정/개정/폐지(이하 “제정 등” 이라 한다.)에 관한 사항의 심의/의결',
            '영문 ToR': '(1) Review and resolve any matters related to the establishment etc. of the Standard;',
        },
        {
            위원회명: `표준총회`,
            위원회코드: 'TA',
            '국문 ToR': '1. 표준의 제정/개정/폐지(이하 “제정 등” 이라 한다.)에 관한 사항의 심의/의결',
            '영문 ToR': '(1) Review and resolve any matters related to the establishment etc. of the Standard;',
        },
        {
            위원회명: `표준총회`,
            위원회코드: 'TA',
            '국문 ToR': '1. 표준의 제정/개정/폐지(이하 “제정 등” 이라 한다.)에 관한 사항의 심의/의결',
            '영문 ToR': '(1) Review and resolve any matters related to the establishment etc. of the Standard;',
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

export default Tor;
