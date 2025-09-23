'use client';
import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export interface SearchType {
    name: string;
    businessParticipantName: string;
    orgCodeCate: string;
    orgCodeSearchValue: string;
    team: string;
    orgPosition: string;
    userClassification: string;
    career: string;
    memberType: string;
    variationClassification: string;
    extension: string;
    phone: string;
    email: string;
    activityPeriodStart?: Date;
    activityPeriodEnd?: Date;
}

const TITLE = `개인이력관리`;

const ManagePersonalHistory = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [searchState, setSearchState] = useState<SearchType>({
        name: ``,
        businessParticipantName: ``,
        orgCodeCate: ``,
        orgCodeSearchValue: ``,
        team: ``,
        orgPosition: ``,
        userClassification: ``,
        career: ``,
        memberType: ``,
        variationClassification: ``,
        extension: ``,
        phone: ``,
        email: ``,
        activityPeriodStart: undefined,
        activityPeriodEnd: undefined,
    });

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

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/standardDraftCompletionProcessing?page=${pageNumber}`);
    };

    const mockData = [
        {
            회사명: '(주)케이티',
            '회원사 구분': '정회원사',
            linkText: { link: `/stc/managePersonalHistory/detail`, data: `홍길동(00000)` },
            'E-mail': `email@email.com`,
            직책: `주임연구원`,
            위원회명: `고정통신 연구반`,
            위원회직책: `위원`,
            활동상태: `활동중`,
        },
        {
            회사명: '(주)케이티',
            '회원사 구분': '정회원사',
            linkText: { link: `/stc/managePersonalHistory/detail`, data: `홍길동(00000)` },
            'E-mail': `email@email.com`,
            직책: `선임연구원`,
            위원회명: `고정통신 연구반`,
            위원회직책: `위원`,
            활동상태: `활동중`,
        },
        {
            회사명: '질병관리본부',
            '회원사 구분': '정회원사',
            linkText: { link: `/stc/managePersonalHistory/detail`, data: `홍길동(00000)` },
            'E-mail': `email@email.com`,
            직책: `주임연구원`,
            위원회명: `고정통신 연구반`,
            위원회직책: `위원`,
            활동상태: `활동중`,
        },
        {
            회사명: '세인시스템',
            '회원사 구분': '정회원사',
            linkText: { link: `/stc/managePersonalHistory/detail`, data: `홍길동(00000)` },
            'E-mail': `email@email.com`,
            직책: `전산담당`,
            위원회명: `블록체인기반기술 프로젝트그룹(PG1006)`,
            위원회직책: `위원`,
            활동상태: `활동중`,
        },
        {
            회사명: '(주)케이티',
            '회원사 구분': '정회원사',
            linkText: { link: `/stc/managePersonalHistory/detail`, data: `홍길동(00000)` },
            'E-mail': `email@email.com`,
            직책: `이사`,
            위원회명: `블록체인기반기술 프로젝트그룹(PG1006)`,
            위원회직책: `위원`,
            활동상태: `활동중`,
        },
        {
            회사명: '(주)케이티',
            '회원사 구분': '정회원사',
            linkText: { link: `/stc/managePersonalHistory/detail`, data: `홍길동(00000)` },
            'E-mail': `email@email.com`,
            직책: `연구소장`,
            위원회명: `블록체인기반기술 프로젝트그룹(PG1006)`,
            위원회직책: `위원`,
            활동상태: `활동중`,
        },
        {
            회사명: '(주)케이티',
            '회원사 구분': '정회원사',
            linkText: { link: `/stc/managePersonalHistory/detail`, data: `홍길동(00000)` },
            'E-mail': `email@email.com`,
            직책: `연구소장`,
            위원회명: `고정통신 연구반`,
            위원회직책: `위원`,
            활동상태: `활동중`,
        },
        {
            회사명: '(주)케이티',
            '회원사 구분': '정회원사',
            linkText: { link: `/stc/managePersonalHistory/detail`, data: `홍길동(00000)` },
            'E-mail': `email@email.com`,
            직책: `수석연구원`,
            위원회명: `표준총회(TA)`,
            위원회직책: `위원`,
            활동상태: `활동중`,
        },
        {
            회사명: '(주)케이티',
            '회원사 구분': '정회원사',
            linkText: { link: `/stc/managePersonalHistory/detail`, data: `홍길동(00000)` },
            'E-mail': `email@email.com`,
            직책: `수석연구원`,
            위원회명: `고정통신 연구반`,
            위원회직책: `위원`,
            활동상태: `활동중`,
        },
        {
            회사명: '(주)케이티',
            '회원사 구분': '정회원사',
            linkText: { link: `/stc/managePersonalHistory/detail`, data: `홍길동(00000)` },
            'E-mail': `email@email.com`,
            직책: `수석연구원`,
            위원회명: `고정통신 연구반`,
            위원회직책: `위원`,
            활동상태: `활동중`,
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
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection mockData={mockDataWithId} totalCount={10} />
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

export default ManagePersonalHistory;
