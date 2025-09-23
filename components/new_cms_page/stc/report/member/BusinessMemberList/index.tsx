'use client';

import { useState } from 'react';
import EditorArea from '@/components/new_cms/stc/feature/EditorArea';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    cate: string;
}

const TITLE = `사업참가자별 위원 명단`;

const BusinessMemberList = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        cate: ``,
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
            성명: `성명`,
            상태: `납입완료`,
            직위: `교수`,
            업체명: `업체명`,
            부서명: `부서명`,
            Email: `email@email.com`,
            전화번호: `000-0000-0000`,
            위원회코드: `TA`,
            위원회직책: `위원`,
            '1년 위원회회의 개최수': `2`,
            참석률: `50`,
            추천일: `YYYY-MM-DD`,
            '퇴임/해임일': ``,
        },
        {
            성명: `성명`,
            상태: `납입유예`,
            직위: `교수`,
            업체명: `업체명`,
            부서명: `부서명`,
            Email: `email@email.com`,
            전화번호: `000-0000-0000`,
            위원회코드: `TA`,
            위원회직책: `위원`,
            '1년 위원회회의 개최수': `2`,
            참석률: `50`,
            추천일: `YYYY-MM-DD`,
            '퇴임/해임일': ``,
        },
        {
            성명: `성명`,
            상태: `투표권 상실`,
            직위: `교수`,
            업체명: `업체명`,
            부서명: `부서명`,
            Email: `email@email.com`,
            전화번호: `000-0000-0000`,
            위원회코드: `TA`,
            위원회직책: `위원`,
            '1년 위원회회의 개최수': `2`,
            참석률: `50`,
            추천일: `YYYY-MM-DD`,
            '퇴임/해임일': ``,
        },
        {
            성명: `성명`,
            상태: `자격정지`,
            직위: `교수`,
            업체명: `업체명`,
            부서명: `부서명`,
            Email: `email@email.com`,
            전화번호: `000-0000-0000`,
            위원회코드: `TA`,
            위원회직책: `위원`,
            '1년 위원회회의 개최수': `2`,
            참석률: `50`,
            추천일: `YYYY-MM-DD`,
            '퇴임/해임일': ``,
        },
        {
            성명: `성명`,
            상태: `제명`,
            직위: `본부장`,
            업체명: `업체명`,
            부서명: `부서명`,
            Email: `email@email.com`,
            전화번호: `000-0000-0000`,
            위원회코드: `TA`,
            위원회직책: `위원`,
            '1년 위원회회의 개최수': `2`,
            참석률: `50`,
            추천일: `YYYY-MM-DD`,
            '퇴임/해임일': ``,
        },
        {
            성명: `성명`,
            상태: `탈퇴`,
            직위: `부교수`,
            업체명: `업체명`,
            부서명: `부서명`,
            Email: `email@email.com`,
            전화번호: `000-0000-0000`,
            위원회코드: `TA`,
            위원회직책: `위원`,
            '1년 위원회회의 개최수': `2`,
            참석률: `50`,
            추천일: `YYYY-MM-DD`,
            '퇴임/해임일': ``,
        },
        {
            성명: `성명`,
            상태: `납입완료`,
            직위: `석좌교수`,
            업체명: `업체명`,
            부서명: `부서명`,
            Email: `email@email.com`,
            전화번호: `000-0000-0000`,
            위원회코드: `TA`,
            위원회직책: `위원`,
            '1년 위원회회의 개최수': `2`,
            참석률: `50`,
            추천일: `YYYY-MM-DD`,
            '퇴임/해임일': ``,
        },
        {
            성명: `성명`,
            상태: `납입유예`,
            직위: `회장`,
            업체명: `업체명`,
            부서명: `부서명`,
            Email: `email@email.com`,
            전화번호: `000-0000-0000`,
            위원회코드: `TA`,
            위원회직책: `위원`,
            '1년 위원회회의 개최수': `2`,
            참석률: `50`,
            추천일: `YYYY-MM-DD`,
            '퇴임/해임일': ``,
        },
        {
            성명: `성명`,
            상태: `투표권 상실`,
            직위: `실장`,
            업체명: `업체명`,
            부서명: `부서명`,
            Email: `email@email.com`,
            전화번호: `000-0000-0000`,
            위원회코드: `TA`,
            위원회직책: `위원`,
            '1년 위원회회의 개최수': `2`,
            참석률: `50`,
            추천일: `YYYY-MM-DD`,
            '퇴임/해임일': ``,
        },
        {
            성명: `성명`,
            상태: `자격정지`,
            직위: `팀장`,
            업체명: `업체명`,
            부서명: `부서명`,
            Email: `email@email.com`,
            전화번호: `000-0000-0000`,
            위원회코드: `TA`,
            위원회직책: `위원`,
            '1년 위원회회의 개최수': `2`,
            참석률: `50`,
            추천일: `YYYY-MM-DD`,
            '퇴임/해임일': ``,
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <EditorArea />
            <TableSection mockData={mockDataWithId} />
        </>
    );
};

export default BusinessMemberList;
