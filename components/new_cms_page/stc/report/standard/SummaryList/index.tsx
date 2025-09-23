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

const TITLE = `국영문요약목록`;

const SummaryList = () => {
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
            분야: `I5`,
            표준번호: `AAAA.AA-00.0000`,
            채택일: `YYYY-MM-DD`,
            국문명: `국문명`,
            국문요약: `국문요약`,
            영문명: `영문명`,
            영문요약: `영문요약`,
        },
        {
            분야: `R1`,
            표준번호: `AAAA.AA-00.0000`,
            채택일: `YYYY-MM-DD`,
            국문명: `국문명`,
            국문요약: `국문요약`,
            영문명: `영문명`,
            영문요약: `영문요약`,
        },
        {
            분야: `I5`,
            표준번호: `AAAA.AA-00.0000`,
            채택일: `YYYY-MM-DD`,
            국문명: `국문명`,
            국문요약: `국문요약`,
            영문명: `영문명`,
            영문요약: `영문요약`,
        },
        {
            분야: `R1`,
            표준번호: `AAAA.AA-00.0000`,
            채택일: `YYYY-MM-DD`,
            국문명: `국문명`,
            국문요약: `국문요약`,
            영문명: `영문명`,
            영문요약: `영문요약`,
        },
        {
            분야: `I5`,
            표준번호: `AAAA.AA-00.0000`,
            채택일: `YYYY-MM-DD`,
            국문명: `국문명`,
            국문요약: `국문요약`,
            영문명: `영문명`,
            영문요약: `영문요약`,
        },
        {
            분야: `R1`,
            표준번호: `AAAA.AA-00.0000`,
            채택일: `YYYY-MM-DD`,
            국문명: `국문명`,
            국문요약: `국문요약`,
            영문명: `영문명`,
            영문요약: `영문요약`,
        },
        {
            분야: `I5`,
            표준번호: `AAAA.AA-00.0000`,
            채택일: `YYYY-MM-DD`,
            국문명: `국문명`,
            국문요약: `국문요약`,
            영문명: `영문명`,
            영문요약: `영문요약`,
        },
        {
            분야: `R1`,
            표준번호: `AAAA.AA-00.0000`,
            채택일: `YYYY-MM-DD`,
            국문명: `국문명`,
            국문요약: `국문요약`,
            영문명: `영문명`,
            영문요약: `영문요약`,
        },
        {
            분야: `I5`,
            표준번호: `AAAA.AA-00.0000`,
            채택일: `YYYY-MM-DD`,
            국문명: `국문명`,
            국문요약: `국문요약`,
            영문명: `영문명`,
            영문요약: `영문요약`,
        },
        {
            분야: `R1`,
            표준번호: `AAAA.AA-00.0000`,
            채택일: `YYYY-MM-DD`,
            국문명: `국문명`,
            국문요약: `국문요약`,
            영문명: `영문명`,
            영문요약: `영문요약`,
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

export default SummaryList;
