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

const TITLE = `Q&A`;

const Qna = () => {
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
        router.push(`/stc/dataYard/qna?page=${pageNumber}`);
    };

    function onClickDeleteButton() {
        if (window.confirm('삭제하시겠습니까?')) {
            //TODO: 삭제 이벤트 추가
        }
    }
    function onClickRegisterReplyButton() {
        router.push('/stc/dataYard/qna/registerReply');
    }
    function onClickModifyReplyButton() {
        router.push('/stc/dataYard/qna/modifyReply');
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
            manageReply: {
                onClickDeleteButton: onClickDeleteButton,
                reply: {
                    isReplied: true,
                    onClickReplyButton: onClickModifyReplyButton,
                },
            },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `N`,
            manageReply: {
                onClickDeleteButton: onClickDeleteButton,
                reply: {
                    isReplied: false,
                    onClickReplyButton: onClickRegisterReplyButton,
                },
            },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manageReply: {
                onClickDeleteButton: onClickDeleteButton,
                reply: {
                    isReplied: true,
                    onClickReplyButton: onClickModifyReplyButton,
                },
            },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manageReply: {
                onClickDeleteButton: onClickDeleteButton,
                reply: {
                    isReplied: false,
                    onClickReplyButton: onClickRegisterReplyButton,
                },
            },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manageReply: {
                onClickDeleteButton: onClickDeleteButton,
                reply: {
                    isReplied: true,
                    onClickReplyButton: onClickModifyReplyButton,
                },
            },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manageReply: {
                onClickDeleteButton: onClickDeleteButton,
                reply: {
                    isReplied: false,
                    onClickReplyButton: onClickRegisterReplyButton,
                },
            },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manageReply: {
                onClickDeleteButton: onClickDeleteButton,
                reply: {
                    isReplied: true,
                    onClickReplyButton: onClickModifyReplyButton,
                },
            },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manageReply: {
                onClickDeleteButton: onClickDeleteButton,
                reply: {
                    isReplied: false,
                    onClickReplyButton: onClickRegisterReplyButton,
                },
            },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manageReply: {
                onClickDeleteButton: onClickDeleteButton,
                reply: {
                    isReplied: true,
                    onClickReplyButton: onClickModifyReplyButton,
                },
            },
        },
        {
            제목: '‘게시글 제목’',
            '작성자 ID': 'ID',
            작성자명: `작성자명`,
            등록일: `YYYY-MM-DD`,
            file: `File.zip`,
            '다운로드 수': `0,000`,
            표출여부: `Y`,
            manageReply: {
                onClickDeleteButton: onClickDeleteButton,
                reply: {
                    isReplied: false,
                    onClickReplyButton: onClickRegisterReplyButton,
                },
            },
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

export default Qna;
