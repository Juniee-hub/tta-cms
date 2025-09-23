'use client';

import { useState } from 'react';
import EditorArea from '@/components/new_cms/stc/feature/EditorArea';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    classification: string;
}

const TITLE = `참가구분별 연락실무자 주소`;

const Address = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        classification: ``,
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
            상태: `납입완료`,
            회사명: `회사명`,
            부서명: `부서명`,
            성명: `성명`,
            직책: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
        },
        {
            상태: `납입유예`,
            회사명: `회사명`,
            부서명: `부서명`,
            성명: `성명`,
            직책: `대표`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
        },
        {
            상태: `투표권 상실`,
            회사명: `회사명`,
            부서명: `부서명`,
            성명: `성명`,
            직책: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
        },
        {
            상태: `자격정지`,
            회사명: `회사명`,
            부서명: `부서명`,
            성명: `성명`,
            직책: `선임`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
        },
        {
            상태: `제명`,
            회사명: `회사명`,
            부서명: `부서명`,
            성명: `성명`,
            직책: `본부장`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
        },
        {
            상태: `탈퇴`,
            회사명: `회사명`,
            부서명: `부서명`,
            성명: `성명`,
            직책: `부교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
        },
        {
            상태: `납입완료`,
            회사명: `회사명`,
            부서명: `부서명`,
            성명: `성명`,
            직책: `석좌교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
        },
        {
            상태: `납입유예`,
            회사명: `회사명`,
            부서명: `부서명`,
            성명: `성명`,
            직책: `회장`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
        },
        {
            상태: `투표권 상실`,
            회사명: `회사명`,
            부서명: `부서명`,
            성명: `성명`,
            직책: `실장`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
        },
        {
            상태: `자격정지`,
            회사명: `회사명`,
            부서명: `부서명`,
            성명: `성명`,
            직책: `팀장`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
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

export default Address;
