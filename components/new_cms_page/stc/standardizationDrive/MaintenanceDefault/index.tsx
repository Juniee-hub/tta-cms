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
    yearDate?: Date;
    isOnlyMaintenance: boolean;
    finalClassification: string;
    size: string;
}

const TITLE = `유지보수`;

const MaintenanceDefault = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        standardClassification: `일반표준`,
        yearCate: `선택`,
        yearDate: undefined,
        isOnlyMaintenance: false,
        finalClassification: `최종표준만보기`,
        size: `100`,
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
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

    const handleSelectAll = (ids: string[]) => {
        setSelectedRows(ids);
    };
    const handleUnSelectAll = () => {
        setSelectedRows([]);
    };
    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };
    function handleReset() {
        setSearchState({
            standardClassification: `일반표준`,
            yearCate: `선택`,
            yearDate: undefined,
            isOnlyMaintenance: false,
            finalClassification: `최종표준만보기`,
            size: `100`,
        });
    }

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/MaintenanceDefault?page=${pageNumber}`);
    };

    const mockData = [
        {
            표준구분: '일반',
            표준번호: 'TTAR-00.0000',
            제개정구분: '제정',
            표준명: '정보통신단체표준 작성지침(기술보고서)',
            '제/개정일': `YYYY-MM-DD`,
            제정PG: `SPC.`,
            현담당PG: `SPC.`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00.0000',
            제개정구분: '제정',
            표준명: '향상된 무선랜 브로드캐스트 서비스 (IEEE Std 000. 00nn-0000)',
            '제/개정일': `YYYY-MM-DD`,
            제정PG: `PG000`,
            현담당PG: `PG000`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00.0000',
            제개정구분: '제정',
            표준명: '정보통신 단체 표준 개정안',
            '제/개정일': `YYYY-MM-DD`,
            제정PG: `PG000`,
            현담당PG: `PG000`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00.0000',
            제개정구분: '제정',
            표준명: '향상된 무선랜 브로드캐스트 서비스 (IEEE Std 000. 00nn-0000)',
            '제/개정일': `YYYY-MM-DD`,
            제정PG: `PG000`,
            현담당PG: `PG000`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00.0000',
            제개정구분: '제정',
            표준명: '정보통신 기술 동향 보고서',
            '제/개정일': `YYYY-MM-DD`,
            제정PG: `PG000`,
            현담당PG: `PG000`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00.0000',
            제개정구분: '제정',
            표준명: '향상된 무선랜 브로드캐스트 서비스 (IEEE Std 000. 00nn-0000)',
            '제/개정일': `YYYY-MM-DD`,
            제정PG: `PG000`,
            현담당PG: `PG000`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00.0000',
            제개정구분: '제정',
            표준명: '정보통신 신기술 가이드라인',
            '제/개정일': `YYYY-MM-DD`,
            제정PG: `PG000`,
            현담당PG: `PG000`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00.0000',
            제개정구분: '제정',
            표준명: '향상된 무선랜 브로드캐스트 서비스 (IEEE Std 000. 00nn-0000)',
            '제/개정일': `YYYY-MM-DD`,
            제정PG: `PG000`,
            현담당PG: `PG000`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00.0000',
            제개정구분: '제정',
            표준명: '정보통신 표준화 계획서',
            '제/개정일': `YYYY-MM-DD`,
            제정PG: `PG000`,
            현담당PG: `PG000`,
        },
        {
            표준구분: '일반',
            표준번호: 'TTAR-00.0000',
            제개정구분: '제정',
            표준명: '향상된 무선랜 브로드캐스트 서비스 (IEEE Std 000. 00nn-0000)',
            '제/개정일': `YYYY-MM-DD`,
            제정PG: `PG000`,
            현담당PG: `PG000`,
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
            <SearchSection totalNum={totalNum} searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} onReset={handleReset} />
            <TableSection
                mockData={mockDataWithId}
                ids={ids}
                selectedRows={selectedRows}
                handleRowSelect={handleRowSelect}
                handleSelectAll={handleSelectAll}
                handleUnSelectAll={handleUnSelectAll}
                totalCount={totalNum}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={10}
                totalCount={totalNum}
                selectedRows={selectedRows}
                ids={ids}
                handleSelectAll={handleSelectAll}
                handleUnSelectAll={handleUnSelectAll}
            />
        </>
    );
};

export default MaintenanceDefault;
