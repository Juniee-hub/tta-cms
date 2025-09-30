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

const TITLE = `관련문서양식`;

const DocumentForm = () => {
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
        router.push(`/stc/dataYard/documentForm?page=${pageNumber}`);
    };

    function onClickDeleteButton() {
        //TODO: 삭제 이벤트 추가
    }
    function onClickModifyButton() {
        router.push('/stc/dataYard/documentForm/modify');
    }

    const mockData = [
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manage: { onClickDeleteButton: onClickDeleteButton, onClickModifyButton: onClickModifyButton },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `N`,
            manage: { onClickDeleteButton: onClickDeleteButton, onClickModifyButton: onClickModifyButton },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manage: { onClickDeleteButton: onClickDeleteButton, onClickModifyButton: onClickModifyButton },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manage: { onClickDeleteButton: onClickDeleteButton, onClickModifyButton: onClickModifyButton },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manage: { onClickDeleteButton: onClickDeleteButton, onClickModifyButton: onClickModifyButton },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manage: { onClickDeleteButton: onClickDeleteButton, onClickModifyButton: onClickModifyButton },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manage: { onClickDeleteButton: onClickDeleteButton, onClickModifyButton: onClickModifyButton },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manage: { onClickDeleteButton: onClickDeleteButton, onClickModifyButton: onClickModifyButton },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manage: { onClickDeleteButton: onClickDeleteButton, onClickModifyButton: onClickModifyButton },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manage: { onClickDeleteButton: onClickDeleteButton, onClickModifyButton: onClickModifyButton },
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

export default DocumentForm;
