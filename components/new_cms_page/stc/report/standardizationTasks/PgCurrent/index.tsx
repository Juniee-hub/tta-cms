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

const TITLE = `위원회(PG)별 표준화과제 추진현황`;

const PgCurrent = () => {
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
            과제번호: `0000-0000`,
            초안번호: '0000-0\n000-00',
            '표준초안명(국문)': `표준초안명`,
            과제채택: `YYYY-\nMM-DD`,
            과제시작: `YYYY-\nMM-DD`,
            초안작성중: `YYYY-\nMM-DD`,
            초안작성완료: `YYYY-\nMM-DD`,
            의견수렴완료: `YYYY-\nMM-DD`,
            의견검토완료: `YYYY-\nMM-DD`,
            표준안심의: `YYYY-\nMM-DD`,
            운영위원회조정: `YYYY-\nMM-DD`,
            단체표준안심의: `YYYY-\nMM-DD`,
            표준공고: `YYYY-\nMM-DD`,
            과제폐지: `YYYY-\nMM-DD`,
            초안통합: `YYYY-\nMM-DD`,
            국가표준채택건의: ``,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0\n000-00',
            '표준초안명(국문)': `표준초안명`,
            과제채택: `YYYY-\nMM-DD`,
            과제시작: `YYYY-\nMM-DD`,
            초안작성중: `YYYY-\nMM-DD`,
            초안작성완료: `YYYY-\nMM-DD`,
            의견수렴완료: `YYYY-\nMM-DD`,
            의견검토완료: `YYYY-\nMM-DD`,
            표준안심의: `YYYY-\nMM-DD`,
            운영위원회조정: `YYYY-\nMM-DD`,
            단체표준안심의: `YYYY-\nMM-DD`,
            표준공고: `YYYY-\nMM-DD`,
            과제폐지: `YYYY-\nMM-DD`,
            초안통합: `YYYY-\nMM-DD`,
            국가표준채택건의: ``,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0\n000-00',
            '표준초안명(국문)': `표준초안명`,
            과제채택: `YYYY-\nMM-DD`,
            과제시작: `YYYY-\nMM-DD`,
            초안작성중: `YYYY-\nMM-DD`,
            초안작성완료: `YYYY-\nMM-DD`,
            의견수렴완료: `YYYY-\nMM-DD`,
            의견검토완료: `YYYY-\nMM-DD`,
            표준안심의: `YYYY-\nMM-DD`,
            운영위원회조정: `YYYY-\nMM-DD`,
            단체표준안심의: `YYYY-\nMM-DD`,
            표준공고: `YYYY-\nMM-DD`,
            과제폐지: `YYYY-\nMM-DD`,
            초안통합: `YYYY-\nMM-DD`,
            국가표준채택건의: ``,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0\n000-00',
            '표준초안명(국문)': `표준초안명`,
            과제채택: `YYYY-\nMM-DD`,
            과제시작: `YYYY-\nMM-DD`,
            초안작성중: `YYYY-\nMM-DD`,
            초안작성완료: `YYYY-\nMM-DD`,
            의견수렴완료: `YYYY-\nMM-DD`,
            의견검토완료: `YYYY-\nMM-DD`,
            표준안심의: `YYYY-\nMM-DD`,
            운영위원회조정: `YYYY-\nMM-DD`,
            단체표준안심의: `YYYY-\nMM-DD`,
            표준공고: `YYYY-\nMM-DD`,
            과제폐지: `YYYY-\nMM-DD`,
            초안통합: `YYYY-\nMM-DD`,
            국가표준채택건의: ``,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0\n000-00',
            '표준초안명(국문)': `표준초안명`,
            과제채택: `YYYY-\nMM-DD`,
            과제시작: `YYYY-\nMM-DD`,
            초안작성중: `YYYY-\nMM-DD`,
            초안작성완료: `YYYY-\nMM-DD`,
            의견수렴완료: `YYYY-\nMM-DD`,
            의견검토완료: `YYYY-\nMM-DD`,
            표준안심의: `YYYY-\nMM-DD`,
            운영위원회조정: `YYYY-\nMM-DD`,
            단체표준안심의: `YYYY-\nMM-DD`,
            표준공고: `YYYY-\nMM-DD`,
            과제폐지: `YYYY-\nMM-DD`,
            초안통합: `YYYY-\nMM-DD`,
            국가표준채택건의: ``,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0\n000-00',
            '표준초안명(국문)': `표준초안명`,
            과제채택: `YYYY-\nMM-DD`,
            과제시작: `YYYY-\nMM-DD`,
            초안작성중: `YYYY-\nMM-DD`,
            초안작성완료: `YYYY-\nMM-DD`,
            의견수렴완료: `YYYY-\nMM-DD`,
            의견검토완료: `YYYY-\nMM-DD`,
            표준안심의: `YYYY-\nMM-DD`,
            운영위원회조정: `YYYY-\nMM-DD`,
            단체표준안심의: `YYYY-\nMM-DD`,
            표준공고: `YYYY-\nMM-DD`,
            과제폐지: `YYYY-\nMM-DD`,
            초안통합: `YYYY-\nMM-DD`,
            국가표준채택건의: ``,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0\n000-00',
            '표준초안명(국문)': `표준초안명`,
            과제채택: `YYYY-\nMM-DD`,
            과제시작: `YYYY-\nMM-DD`,
            초안작성중: `YYYY-\nMM-DD`,
            초안작성완료: `YYYY-\nMM-DD`,
            의견수렴완료: `YYYY-\nMM-DD`,
            의견검토완료: `YYYY-\nMM-DD`,
            표준안심의: `YYYY-\nMM-DD`,
            운영위원회조정: `YYYY-\nMM-DD`,
            단체표준안심의: `YYYY-\nMM-DD`,
            표준공고: `YYYY-\nMM-DD`,
            과제폐지: `YYYY-\nMM-DD`,
            초안통합: `YYYY-\nMM-DD`,
            국가표준채택건의: ``,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0\n000-00',
            '표준초안명(국문)': `표준초안명`,
            과제채택: `YYYY-\nMM-DD`,
            과제시작: `YYYY-\nMM-DD`,
            초안작성중: `YYYY-\nMM-DD`,
            초안작성완료: `YYYY-\nMM-DD`,
            의견수렴완료: `YYYY-\nMM-DD`,
            의견검토완료: `YYYY-\nMM-DD`,
            표준안심의: `YYYY-\nMM-DD`,
            운영위원회조정: `YYYY-\nMM-DD`,
            단체표준안심의: `YYYY-\nMM-DD`,
            표준공고: `YYYY-\nMM-DD`,
            과제폐지: `YYYY-\nMM-DD`,
            초안통합: `YYYY-\nMM-DD`,
            국가표준채택건의: ``,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0\n000-00',
            '표준초안명(국문)': `표준초안명`,
            과제채택: `YYYY-\nMM-DD`,
            과제시작: `YYYY-\nMM-DD`,
            초안작성중: `YYYY-\nMM-DD`,
            초안작성완료: `YYYY-\nMM-DD`,
            의견수렴완료: `YYYY-\nMM-DD`,
            의견검토완료: `YYYY-\nMM-DD`,
            표준안심의: `YYYY-\nMM-DD`,
            운영위원회조정: `YYYY-\nMM-DD`,
            단체표준안심의: `YYYY-\nMM-DD`,
            표준공고: `YYYY-\nMM-DD`,
            과제폐지: `YYYY-\nMM-DD`,
            초안통합: `YYYY-\nMM-DD`,
            국가표준채택건의: ``,
        },
        {
            과제번호: `0000-0000`,
            초안번호: '0000-0\n000-00',
            '표준초안명(국문)': `표준초안명`,
            과제채택: `YYYY-\nMM-DD`,
            과제시작: `YYYY-\nMM-DD`,
            초안작성중: `YYYY-\nMM-DD`,
            초안작성완료: `YYYY-\nMM-DD`,
            의견수렴완료: `YYYY-\nMM-DD`,
            의견검토완료: `YYYY-\nMM-DD`,
            표준안심의: `YYYY-\nMM-DD`,
            운영위원회조정: `YYYY-\nMM-DD`,
            단체표준안심의: `YYYY-\nMM-DD`,
            표준공고: `YYYY-\nMM-DD`,
            과제폐지: `YYYY-\nMM-DD`,
            초안통합: `YYYY-\nMM-DD`,
            국가표준채택건의: ``,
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

export default PgCurrent;
