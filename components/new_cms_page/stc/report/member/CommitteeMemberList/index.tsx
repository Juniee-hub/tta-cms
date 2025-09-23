'use client';

import { useState } from 'react';
import EditorArea from '@/components/new_cms/stc/feature/EditorArea';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    org: string;
}

const TITLE = `위원회별 위원명단`;

const CommitteeMemberList = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        org: ``,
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
            직책: `의장`,
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
            회원사구분: `준회원사`,
            비고: ``,
        },
        {
            직책: `부의장`,
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `대표`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
            회원사구분: `준회원사`,
            비고: ``,
        },
        {
            직책: `부의장`,
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
            회원사구분: `준회원사`,
            비고: ``,
        },
        {
            직책: `간사`,
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `선임`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
            회원사구분: `준회원사`,
            비고: ``,
        },
        {
            직책: `위원`,
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `본부장`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
            회원사구분: `준회원사`,
            비고: ``,
        },
        {
            직책: `위원`,
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `부교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
            회원사구분: `정회원사`,
            비고: ``,
        },
        {
            직책: `위원`,
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `석좌교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
            회원사구분: `정회원사`,
            비고: ``,
        },
        {
            직책: `위원`,
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `회장`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
            회원사구분: `정회원사`,
            비고: ``,
        },
        {
            직책: `위원`,
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `실장`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
            회원사구분: `정회원사`,
            비고: ``,
        },
        {
            직책: `위원`,
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `팀장`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
            주소: `주소명`,
            우편번호: `00000`,
            회원사구분: `정회원사`,
            비고: ``,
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

export default CommitteeMemberList;
