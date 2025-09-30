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

const TITLE = `IPR 인지통보서`;

const NoticeRecognition = () => {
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
        router.push(`/stc/iprProcessing/noticeRecognition?page=${pageNumber}`);
    };

    const mockData = [
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/noticeRecognition/detail`, data: '표준명' },
            지식재산권자: '한국전자기술연구원',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/noticeRecognition/detail`, data: '표준명' },
            지식재산권자: '㈜위니텍',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/noticeRecognition/detail`, data: '표준명' },
            지식재산권자: '한국전자기술연구원',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/noticeRecognition/detail`, data: '표준명' },
            지식재산권자: '전승주',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/noticeRecognition/detail`, data: '표준명' },
            지식재산권자: '세종대학교산학협력단',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/noticeRecognition/detail`, data: '표준명' },
            지식재산권자: '한국전자기술연구원',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/noticeRecognition/detail`, data: '표준명' },
            지식재산권자: '한국전자기술연구원',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/noticeRecognition/detail`, data: '표준명' },
            지식재산권자: '한국전자기술연구원',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/noticeRecognition/detail`, data: '표준명' },
            지식재산권자: '서울외국어대학원대학교 산학협력단',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
        },
        {
            '관련 번호': '0000-0000',
            linkText: { link: `/stc/iprProcessing/noticeRecognition/detail`, data: '표준명' },
            지식재산권자: '한국전자기술연구원',
            '건 수': `00`,
            제출일: `YYYY-MM-DD`,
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

export default NoticeRecognition;
