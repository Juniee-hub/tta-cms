'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export interface SearchType {
    org: string;
    size: string;
    cate: string;
    searchValue: string;
}

const TITLE = `회의일정`;

const RegisterMeetingSchedule = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        org: `선택`,
        size: `10`,
        cate: `회의번호`,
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

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/standardizationDrive/registerMeetingSchedule?page=${pageNumber}`);
    };

    const mockData = [
        {
            linkText: { link: `/stc/committeeMeeting/registerMeetingSchedule/modify`, data: '0000-0000' },
            회의차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의구분: `정기회의`,
            회의장소: `온라인(예정)`,
            회의종류: `대면회의`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/registerMeetingSchedule/modify`, data: '0000-0000' },
            회의차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의구분: `정기회의`,
            회의장소: `TTA 9-A 회의실 또는 ETRI 서울사부소`,
            회의종류: `대면회의`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/registerMeetingSchedule/modify`, data: '0000-0000' },
            회의차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의구분: `정기회의`,
            회의장소: `TTA`,
            회의종류: `대면회의`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/registerMeetingSchedule/modify`, data: '0000-0000' },
            회의차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의구분: `정기회의`,
            회의장소: `한국통신학회`,
            회의종류: `대면회의`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/registerMeetingSchedule/modify`, data: '0000-0000' },
            회의차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의구분: `정기회의`,
            회의장소: `TTA 지하1층 스튜디오 회의장`,
            회의종류: `대면회의`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/registerMeetingSchedule/modify`, data: '0000-0000' },
            회의차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의구분: `정기회의`,
            회의장소: `스페이스쉐어 서울역센터`,
            회의종류: `대면회의`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/registerMeetingSchedule/modify`, data: '0000-0000' },
            회의차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의구분: `정기회의`,
            회의장소: `ETRI 서울사무소`,
            회의종류: `대면회의`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/registerMeetingSchedule/modify`, data: '0000-0000' },
            회의차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의구분: `정기회의`,
            회의장소: `온라인 전자회의`,
            회의종류: `대면회의`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/registerMeetingSchedule/modify`, data: '0000-0000' },
            회의차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의구분: `정기회의`,
            회의장소: `온라인(예정)`,
            회의종류: `대면회의`,
        },
        {
            linkText: { link: `/stc/committeeMeeting/registerMeetingSchedule/modify`, data: '0000-0000' },
            회의차수: '제00차',
            회의기간: `YYYY-MM-DD HH시 ~ YYYY-MM-DD HH시`,
            회의구분: `정기회의`,
            회의장소: `TTA 9-A 회의실TTA 9-A 회의실`,
            회의종류: `대면회의`,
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
            <TableSection mockData={mockDataWithId} ids={ids} selectedRows={selectedRows} totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default RegisterMeetingSchedule;
