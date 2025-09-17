'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export interface SearchType {
    org: string;
    year: string;
}

const TITLE = `참가자입력`;

const EnterParticipants = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        org: `선택`,
        year: `선택`,
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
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
        router.push(`/stc/standardizationDrive/enterParticipants?page=${pageNumber}`);
    };

    const mockData = [
        {
            linkText: { link: `/stc/committeeMeeting/enterParticipants/detail`, data: '0000-0000' },
            차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의종류: `정기회의`,
            '참석자수 (참석/총원)': `00명/00명`,
            회의장소: `온라인(예정)`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/enterParticipants/detail`, data: '0000-0000' },
            차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의종류: `정기회의`,
            '참석자수 (참석/총원)': `00명/00명`,
            회의장소: `TTA 9-A 회의실 또는 ETRI 서울사무소`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/enterParticipants/detail`, data: '0000-0000' },
            차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의종류: `정기회의`,
            '참석자수 (참석/총원)': `00명/00명`,
            회의장소: `TTA`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/enterParticipants/detail`, data: '0000-0000' },
            차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의종류: `정기회의`,
            '참석자수 (참석/총원)': `00명/00명`,
            회의장소: `한국통산학회`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/enterParticipants/detail`, data: '0000-0000' },
            차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의종류: `정기회의`,
            '참석자수 (참석/총원)': `00명/00명`,
            회의장소: `TTA, 지하1층 스튜디오 회의장`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/enterParticipants/detail`, data: '0000-0000' },
            차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의종류: `정기회의`,
            '참석자수 (참석/총원)': `00명/00명`,
            회의장소: `스페이스쉐어 서울역센터`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/enterParticipants/detail`, data: '0000-0000' },
            차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의종류: `정기회의`,
            '참석자수 (참석/총원)': `00명/00명`,
            회의장소: `ETRI 서울사무소`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/enterParticipants/detail`, data: '0000-0000' },
            차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의종류: `정기회의`,
            '참석자수 (참석/총원)': `00명/00명`,
            회의장소: `온라인 전자회의`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/enterParticipants/detail`, data: '0000-0000' },
            차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의종류: `정기회의`,
            '참석자수 (참석/총원)': `00명/00명`,
            회의장소: `TTA 9-A 회의실`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/enterParticipants/detail`, data: '0000-0000' },
            차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의종류: `정기회의`,
            '참석자수 (참석/총원)': `00명/00명`,
            회의장소: `TTA 11층 회의실`,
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
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default EnterParticipants;
