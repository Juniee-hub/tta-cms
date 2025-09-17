'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import DetailTableSection from './DetailTableSection';
import BottomSection from './BottomSection';

export interface SearchType {
    org: string;
    year: string;
}

const TITLE = `참가자입력`;

const EnterParticipantsDetail = () => {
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

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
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
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    const detail_mockData = [
        {
            직책: `의장`,
            성명: `홍길동(00000)`,
            직위: `본부장`,
            업체명: `한국전자통신연구원`,
            isAttend: `제정`,
            isSubmissionContributed: `제출`,
            연속불참횟수: `0회`,
        },
        {
            직책: `부의장`,
            성명: `홍길동(00000)`,
            직위: `펠로우`,
            업체명: `삼성전자(주)`,
            isAttend: `제정`,
            isSubmissionContributed: `제출`,
            연속불참횟수: `0회`,
        },
        {
            직책: `부의장`,
            성명: `홍길동(00000)`,
            직위: `교수`,
            업체명: `한국외국어대학교`,
            isAttend: `제정`,
            isSubmissionContributed: `제출`,
            연속불참횟수: `0회`,
        },
        {
            직책: `간사`,
            성명: `홍길동(00000)`,
            직위: `본부장`,
            업체명: `(주)엘지유플러스`,
            isAttend: `제정`,
            isSubmissionContributed: `제출`,
            연속불참횟수: `0회`,
        },
        {
            직책: `위원`,
            성명: `홍길동(00000)`,
            직위: `연구소장`,
            업체명: `(주)케이티`,
            isAttend: `제정`,
            isSubmissionContributed: `제출`,
            연속불참횟수: `0회`,
        },
        {
            직책: `의장`,
            성명: `홍길동(00000)`,
            직위: `팀장`,
            업체명: `동국대학교`,
            isAttend: `제정`,
            isSubmissionContributed: `제출`,
            연속불참횟수: `0회`,
        },
        {
            직책: `의장`,
            성명: `홍길동(00000)`,
            직위: `원장/전무`,
            업체명: `아이비앤에스컨설팅`,
            isAttend: `제정`,
            isSubmissionContributed: `제출`,
            연속불참횟수: `0회`,
        },
        {
            직책: `위원`,
            성명: `홍길동(00000)`,
            직위: `대표`,
            업체명: `동국대학교`,
            isAttend: `제정`,
            isSubmissionContributed: `제출`,
            연속불참횟수: `0회`,
        },
        {
            직책: `위원`,
            성명: `홍길동(00000)`,
            직위: `명예교수`,
            업체명: `한국방송공사`,
            isAttend: `제정`,
            isSubmissionContributed: `제출`,
            연속불참횟수: `0회`,
        },
        {
            직책: `위원`,
            성명: `홍길동(00000)`,
            직위: `수석`,
            업체명: `한국전자통신연구원`,
            isAttend: `제정`,
            isSubmissionContributed: `제출`,
            연속불참횟수: `0회`,
        },
    ];

    const detailMockDataWithId = detail_mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection mockData={mockDataWithId} />
            <DetailTableSection mockData={detailMockDataWithId} />
            <BottomSection />
        </>
    );
};

export default EnterParticipantsDetail;
