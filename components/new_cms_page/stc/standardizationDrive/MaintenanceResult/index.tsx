'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export interface SearchType {
    standardClassification: string;
    yearCate: string;
    org: string;
    keywordCate: string;
    keywordValue: string;
}

const TITLE = `유지보수 결과`;

const MaintenanceResult = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        standardClassification: `일반표준`,
        yearCate: `선택`,
        org: `전체`,
        keywordCate: `표준명`,
        keywordValue: ``,
    });

    const onSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };
    const totalNum = 30;
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onClickSelectAllButton = (ids: string[]) => {
        setSelectedRows(ids);
    };
    const onClickUnSelectAllButton = () => {
        setSelectedRows([]);
    };
    const onClickRowSelectButton = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };
    function onClickResetButton() {
        setSearchState({
            standardClassification: `일반표준`,
            yearCate: `선택`,
            org: `전체`,
            keywordCate: `표준명`,
            keywordValue: ``,
        });
    }

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/maintenanceResult?page=${pageNumber}`);
    };

    const mockData = [
        {
            표준구분: '일반',
            표준번호: 'TTAR-00\n.0000',
            구분: '제정',
            표준명: '정보통신단체표준\n작성지침(기술보고서)',
            '제/개정일': `YYYY-\nMM-DD`,
            제정PG: `PG201`,
            현담당PG: `PG201`,
            'input-검토결과': ``,
            'input-완료예정일': ``,
            'input-검토내용(1)(2)': [``, ``],
            'input-비고': ``,
            검토이력: `0`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00\n.0000',
            구분: '제정',
            표준명: '정보통신단체표준\n작성지침(기술보고서)',
            '제/개정일': `YYYY-\nMM-DD`,
            제정PG: `PG201`,
            현담당PG: `PG201`,
            'input-검토결과': ``,
            'input-완료예정일': ``,
            'input-검토내용(1)(2)': [``, ``],
            'input-비고': ``,
            검토이력: `0`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00\n.0000',
            구분: '제정',
            표준명: '정보통신단체표준\n작성지침(기술보고서)',
            '제/개정일': `YYYY-\nMM-DD`,
            제정PG: `PG201`,
            현담당PG: `PG201`,
            'input-검토결과': ``,
            'input-완료예정일': ``,
            'input-검토내용(1)(2)': [``, ``],
            'input-비고': ``,
            검토이력: `0`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00\n.0000',
            구분: '제정',
            표준명: '정보통신단체표준\n작성지침(기술보고서)',
            '제/개정일': `YYYY-\nMM-DD`,
            제정PG: `PG201`,
            현담당PG: `PG201`,
            'input-검토결과': ``,
            'input-완료예정일': ``,
            'input-검토내용(1)(2)': [``, ``],
            'input-비고': ``,
            검토이력: `0`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00\n.0000',
            구분: '제정',
            표준명: '정보통신단체표준\n작성지침(기술보고서)',
            '제/개정일': `YYYY-\nMM-DD`,
            제정PG: `PG201`,
            현담당PG: `PG201`,
            'input-검토결과': ``,
            'input-완료예정일': ``,
            'input-검토내용(1)(2)': [``, ``],
            'input-비고': ``,
            검토이력: `0`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00\n.0000',
            구분: '제정',
            표준명: '정보통신단체표준\n작성지침(기술보고서)',
            '제/개정일': `YYYY-\nMM-DD`,
            제정PG: `PG201`,
            현담당PG: `PG201`,
            'input-검토결과': ``,
            'input-완료예정일': ``,
            'input-검토내용(1)(2)': [``, ``],
            'input-비고': ``,
            검토이력: `0`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00\n.0000',
            구분: '제정',
            표준명: '정보통신단체표준\n작성지침(기술보고서)',
            '제/개정일': `YYYY-\nMM-DD`,
            제정PG: `PG201`,
            현담당PG: `PG201`,
            'input-검토결과': ``,
            'input-완료예정일': ``,
            'input-검토내용(1)(2)': [``, ``],
            'input-비고': ``,
            검토이력: `0`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00\n.0000',
            구분: '제정',
            표준명: '정보통신단체표준\n작성지침(기술보고서)',
            '제/개정일': `YYYY-\nMM-DD`,
            제정PG: `PG201`,
            현담당PG: `PG201`,
            'input-검토결과': ``,
            'input-완료예정일': ``,
            'input-검토내용(1)(2)': [``, ``],
            'input-비고': ``,
            검토이력: `0`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00\n.0000',
            구분: '제정',
            표준명: '정보통신단체표준\n작성지침(기술보고서)',
            '제/개정일': `YYYY-\nMM-DD`,
            제정PG: `PG201`,
            현담당PG: `PG201`,
            'input-검토결과': ``,
            'input-완료예정일': ``,
            'input-검토내용(1)(2)': [``, ``],
            'input-비고': ``,
            검토이력: `0`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00\n.0000',
            구분: '제정',
            표준명: '정보통신단체표준\n작성지침(기술보고서)',
            '제/개정일': `YYYY-\nMM-DD`,
            제정PG: `PG201`,
            현담당PG: `PG201`,
            'input-검토결과': ``,
            'input-완료예정일': ``,
            'input-검토내용(1)(2)': [``, ``],
            'input-비고': ``,
            검토이력: `0`,
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    const ids = mockDataWithId.map((item) => item.id);

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection totalNum={totalNum} searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} onReset={onClickResetButton} />
            <TableSection
                mockData={mockDataWithId}
                ids={ids}
                selectedRows={selectedRows}
                onClickRowSelectButton={onClickRowSelectButton}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
                totalCount={totalNum}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={10}
                totalCount={totalNum}
                selectedRows={selectedRows}
                ids={ids}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
            />
        </>
    );
};

export default MaintenanceResult;
