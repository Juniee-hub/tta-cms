'use client';
import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export interface SearchType {
    standardSort: string;
    lang: string;
    standardNum: string;
    taskCode: string;
    korStandardName: string;
    enactmentRevisionClassification: string;
    engStandardName: string;
    standardDateRangeStart?: Date;
    standardDateRangeEnd?: Date;
    ifFile: string;
    isAbolish: string;
    sortCode: string;
    kcsStandard: string;
    financePG: string;
    chargeTC: string;
    chargePG: string;
    informationCommunicationSortFunctionDomainBigCate: string;
    informationCommunicationSortFunctionDomainBigText: string;
    informationCommunicationSortFunctionDomainMidCate: string;
    informationCommunicationSortFunctionDomainMidText: string;
    informationCommunicationSortTechnologyDomainBigCate: string;
    informationCommunicationSortTechnologyDomainBigText: string;
    informationCommunicationSortTechnologyDomainMidCate: string;
    informationCommunicationSortTechnologyDomainMidText: string;
}

const TITLE = `정보통신단체표준`;

const StandardsInformationCommunicationOrganizations = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const initialSearchState = {
        standardSort: `표준`,
        lang: `국문`,
        standardNum: ``,
        taskCode: ``,
        korStandardName: ``,
        enactmentRevisionClassification: `선택`,
        engStandardName: ``,
        standardDateRangeStart: undefined,
        standardDateRangeEnd: undefined,
        ifFile: `선택`,
        isAbolish: `선택`,
        sortCode: `선택`,
        kcsStandard: `선택`,
        financePG: `선택`,
        chargeTC: `선택`,
        chargePG: `선택`,
        informationCommunicationSortFunctionDomainBigCate: ``,
        informationCommunicationSortFunctionDomainBigText: ``,
        informationCommunicationSortFunctionDomainMidCate: ``,
        informationCommunicationSortFunctionDomainMidText: ``,
        informationCommunicationSortTechnologyDomainBigCate: ``,
        informationCommunicationSortTechnologyDomainBigText: ``,
        informationCommunicationSortTechnologyDomainMidCate: ``,
        informationCommunicationSortTechnologyDomainMidText: ``,
    };
    const [searchState, setSearchState] = useState<SearchType>(initialSearchState);

    const handleSearchChange = (key: keyof SearchType, value: any) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const currentPage = Number(searchParams?.get('page')) || 1;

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

    function handleResetSearchState() {
        setSearchState(initialSearchState);
    }

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/standardsInformationCommunicationOrganizations?page=${pageNumber}`);
    };

    const mockData = [
        {
            standardNum: 'TTAR-00.0000',
            linkText: { link: `/stc/standardizationDrive/standardsInformationCommunicationOrganizations/detail`, data: `정보통신단체표준 작성지침(기술보고서)` },
            date: `YYYY-MM-DD`,
            pg: `SPC.`,
            manageNum: `TTA000000`,
            sfq: `000`,
        },
        {
            standardNum: 'TTAE.IE-000.\n00nn-0000',
            linkText: { link: `/stc/standardizationDrive/standardsInformationCommunicationOrganizations/detail`, data: `향상된 무선랜 브로드캐스트 서비스 (IEEE Std 000. 00nn-0000)` },
            date: `YYYY-MM-DD`,
            pg: `PG000`,
            manageNum: `TTA000000`,
            sfq: `000`,
        },
        {
            standardNum: 'TTAR-00.0000',
            linkText: { link: `/stc/standardizationDrive/standardsInformationCommunicationOrganizations/detail`, data: `정보통신단체표준 작성지침(기술보고서)` },
            date: `YYYY-MM-DD`,
            pg: `SPC.`,
            manageNum: `TTA000000`,
            sfq: `000`,
        },
        {
            standardNum: 'TTAE.IE-000.\n00nn-0000',
            linkText: { link: `/stc/standardizationDrive/standardsInformationCommunicationOrganizations/detail`, data: `향상된 무선랜 브로드캐스트 서비스 (IEEE Std 000. 00nn-0000)` },
            date: `YYYY-MM-DD`,
            pg: `PG000`,
            manageNum: `TTA000000`,
            sfq: `000`,
        },
        {
            standardNum: 'TTAR-00.0000',
            linkText: { link: `/stc/standardizationDrive/standardsInformationCommunicationOrganizations/detail`, data: `정보통신단체표준 작성지침(기술보고서)` },
            date: `YYYY-MM-DD`,
            pg: `SPC.`,
            manageNum: `TTA000000`,
            sfq: `000`,
        },
        {
            standardNum: 'TTAE.IE-000.\n00nn-0000',
            linkText: { link: `/stc/standardizationDrive/standardsInformationCommunicationOrganizations/detail`, data: `향상된 무선랜 브로드캐스트 서비스 (IEEE Std 000. 00nn-0000)` },
            date: `YYYY-MM-DD`,
            pg: `PG000`,
            manageNum: `TTA000000`,
            sfq: `000`,
        },
        {
            standardNum: 'TTAR-00.0000',
            linkText: { link: `/stc/standardizationDrive/standardsInformationCommunicationOrganizations/detail`, data: `정보통신단체표준 작성지침(기술보고서)` },
            date: `YYYY-MM-DD`,
            pg: `SPC.`,
            manageNum: `TTA000000`,
            sfq: `000`,
        },
        {
            standardNum: 'TTAE.IE-000.\n00nn-0000',
            linkText: { link: `/stc/standardizationDrive/standardsInformationCommunicationOrganizations/detail`, data: `향상된 무선랜 브로드캐스트 서비스 (IEEE Std 000. 00nn-0000)` },
            date: `YYYY-MM-DD`,
            pg: `PG000`,
            manageNum: `TTA000000`,
            sfq: `000`,
        },
        {
            standardNum: 'TTAR-00.0000',
            linkText: { link: `/stc/standardizationDrive/standardsInformationCommunicationOrganizations/detail`, data: `정보통신단체표준 작성지침(기술보고서)` },
            date: `YYYY-MM-DD`,
            pg: `SPC.`,
            manageNum: `TTA000000`,
            sfq: `000`,
        },
        {
            standardNum: 'TTAE.IE-000.\n00nn-0000',
            linkText: { link: `/stc/standardizationDrive/standardsInformationCommunicationOrganizations/detail`, data: `향상된 무선랜 브로드캐스트 서비스 (IEEE Std 000. 00nn-0000)` },
            date: `YYYY-MM-DD`,
            pg: `PG000`,
            manageNum: `TTA000000`,
            sfq: `000`,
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
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} onReset={handleResetSearchState} />
            <TableSection
                mockData={mockDataWithId}
                ids={ids}
                selectedRows={selectedRows}
                handleRowSelect={handleRowSelect}
                handleSelectAll={handleSelectAll}
                handleUnSelectAll={handleUnSelectAll}
                totalCount={10}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={10}
                totalCount={30}
                selectedRows={selectedRows}
                ids={ids}
                handleSelectAll={handleSelectAll}
                handleUnSelectAll={handleUnSelectAll}
            />
        </>
    );
};

export default StandardsInformationCommunicationOrganizations;
