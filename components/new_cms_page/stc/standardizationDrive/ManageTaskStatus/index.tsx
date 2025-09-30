'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export interface SearchType {
    cate: string;
    searchValue: string;
}

const TITLE = `과제추진현황관리`;

const ManageTaskStatus = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        cate: `선택`,
        searchValue: ``,
    });

    const onSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/manageTaskStatus?page=${pageNumber}`);
    };

    const mockData = [
        {
            proposalNum: '0000-0000',
            taskNum: '0000-0000',
            standardSort: '표준',
            taskClassification: '제정',
            linkText: { link: '/stc/standardizationDrive/manageTaskStatus/detail', data: '제안표준명 00' },
            draftName: `국문초안명`,
            org: `관련 표준화위원회`,
            contact: `홍길동`,
            status: `보완요청`,
        },
        {
            proposalNum: '0000-0000',
            taskNum: '0000-0000',
            standardSort: '기술보고서',
            taskClassification: '개정',
            linkText: { link: '/stc/standardizationDrive/manageTaskStatus/detail', data: '제안표준명 00' },
            draftName: `국문초안명`,
            org: `관련 표준화위원회`,
            contact: `홍길동`,
            status: `초안작성완료`,
        },
        {
            proposalNum: '0000-0000',
            taskNum: '0000-0000',
            standardSort: '기술규격',
            taskClassification: '폐지',
            linkText: { link: '/stc/standardizationDrive/manageTaskStatus/detail', data: '제안표준명 00' },
            draftName: `국문초안명`,
            org: `관련 표준화위원회`,
            contact: `홍길동`,
            status: `접수`,
        },
        {
            proposalNum: '0000-0000',
            taskNum: '0000-0000',
            standardSort: '표준',
            taskClassification: '제정',
            linkText: { link: '/stc/standardizationDrive/manageTaskStatus/detail', data: '제안표준명 00' },
            draftName: `국문초안명`,
            org: `관련 표준화위원회`,
            contact: `홍길동`,
            status: `의견수렴시작`,
        },
        {
            proposalNum: '0000-0000',
            taskNum: '0000-0000',
            standardSort: '기술보고서',
            taskClassification: '개정',
            linkText: { link: '/stc/standardizationDrive/manageTaskStatus/detail', data: '제안표준명 00' },
            draftName: `국문초안명`,
            org: `관련 표준화위원회`,
            contact: `홍길동`,
            status: `보완완료`,
        },
        {
            proposalNum: '0000-0000',
            taskNum: '0000-0000',
            standardSort: '기술규격',
            taskClassification: '폐지',
            linkText: { link: '/stc/standardizationDrive/manageTaskStatus/detail', data: '제안표준명 00' },
            draftName: `국문초안명`,
            org: `관련 표준화위원회`,
            contact: `홍길동`,
            status: `초안접수중`,
        },
        {
            proposalNum: '0000-0000',
            taskNum: '0000-0000',
            standardSort: '표준',
            taskClassification: '제정',
            linkText: { link: '/stc/standardizationDrive/manageTaskStatus/detail', data: '제안표준명 00' },
            draftName: `국문초안명`,
            org: `관련 표준화위원회`,
            contact: `홍길동`,
            status: `의견수렴시작`,
        },
        {
            proposalNum: '0000-0000',
            taskNum: '0000-0000',
            standardSort: '기술보고서',
            taskClassification: '개정',
            linkText: { link: '/stc/standardizationDrive/manageTaskStatus/detail', data: '제안표준명 00' },
            draftName: `국문초안명`,
            org: `관련 표준화위원회`,
            contact: `홍길동`,
            status: `보완요청`,
        },
        {
            proposalNum: '0000-0000',
            taskNum: '0000-0000',
            standardSort: '기술규격',
            taskClassification: '폐지',
            linkText: { link: '/stc/standardizationDrive/manageTaskStatus/detail', data: '제안표준명 00' },
            draftName: `국문초안명`,
            org: `관련 표준화위원회`,
            contact: `홍길동`,
            status: `초안작성완료`,
        },
        {
            proposalNum: '0000-0000',
            taskNum: '0000-0000',
            standardSort: '표준',
            taskClassification: '제정',
            linkText: { link: '/stc/standardizationDrive/manageTaskStatus/detail', data: '제안표준명 00' },
            draftName: `국문초안명`,
            org: `관련 표준화위원회`,
            contact: `홍길동`,
            status: `접수`,
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} />
            <TableSection mockData={mockDataWithId} totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default ManageTaskStatus;
