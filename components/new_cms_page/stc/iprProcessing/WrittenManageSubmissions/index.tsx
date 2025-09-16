'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export interface SearchType {
    isSubmission: string;
    cate: string;
    searchValue: string;
}

const TITLE = `IPR 확약서 제출관리`;

const WrittenManageSubmissions = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        isSubmission: `전체`,
        cate: `전체`,
        searchValue: ``,
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };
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

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/deliberationCollectiveStandards?page=${pageNumber}`);
    };

    const mockData = [
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/writtenManageSubmissions/detail`, data: '표준명' },
            지식재산권자: '한국전자기술연구원',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/writtenManageSubmissions/detail`, data: '표준명' },
            지식재산권자: '㈜위니텍',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/writtenManageSubmissions/detail`, data: '표준명' },
            지식재산권자: '한국전자기술연구원',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/writtenManageSubmissions/detail`, data: '표준명' },
            지식재산권자: '전승주',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/writtenManageSubmissions/detail`, data: '표준명' },
            지식재산권자: '세종대학교산학협력단',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/writtenManageSubmissions/detail`, data: '표준명' },
            지식재산권자: '한국전자기술연구원',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/writtenManageSubmissions/detail`, data: '표준명' },
            지식재산권자: '한국전자기술연구원',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/writtenManageSubmissions/detail`, data: '표준명' },
            지식재산권자: '한국전자기술연구원',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/writtenManageSubmissions/detail`, data: '표준명' },
            지식재산권자: '서울외국어대학원대학교 산학협력단',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/writtenManageSubmissions/detail`, data: '표준명' },
            지식재산권자: '한국전자기술연구원',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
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

export default WrittenManageSubmissions;
