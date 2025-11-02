'use client';

import React, { useState } from 'react';
import {
    useGetBoardList,
    useGetBoardDetail,
    useCreateBoardPost,
    useInsertAnswer,
} from '@/components/new_cms_page/ise/Board';

/**
 * ISE CMS 알림마당 사용 예제
 * 
 * 이 컴포넌트는 알림마당(게시판) API를 사용하는 방법을 보여줍니다.
 */
export default function BoardExample() {
    const [selectedBoardId, setSelectedBoardId] = useState<string>('');
    const [boardType, setBoardType] = useState<string>('NOTICE');

    // 게시판 목록 조회
    const { data: boards, isLoading: boardsLoading } = useGetBoardList({
        boardType: boardType,
        page: 0,
        size: 20,
    });

    // 게시판 상세 조회
    const { data: boardDetail, isLoading: detailLoading } = useGetBoardDetail({
        boardId: selectedBoardId,
    });

    // 게시판 등록
    const { mutate: createPost, isPending: isCreating } = useCreateBoardPost();

    // 답변 등록
    const { mutate: insertAnswer, isPending: isAnswering } = useInsertAnswer();

    const handleCreatePost = () => {
        createPost({
            boardType: boardType,
            boardTitle: '새로운 공지사항',
            boardContent: '공지사항 내용입니다.',
        });
    };

    const handleInsertAnswer = () => {
        if (!selectedBoardId) return;

        insertAnswer({
            boardId: selectedBoardId,
            answerContent: '답변 내용입니다.',
        });
    };

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold">알림마당</h1>

            {/* 게시판 타입 선택 및 등록 */}
            <div className="flex gap-2">
                <select
                    className="px-3 py-2 border rounded-lg"
                    value={boardType}
                    onChange={(e) => setBoardType(e.target.value)}
                >
                    <option value="NOTICE">공지사항</option>
                    <option value="FAQ">FAQ</option>
                    <option value="QNA">Q&A</option>
                </select>
                <button
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
                    onClick={handleCreatePost}
                    disabled={isCreating}
                >
                    {isCreating ? '등록 중...' : '새 글 등록'}
                </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
                {/* 게시판 목록 */}
                <div className="p-4 bg-white rounded-lg shadow">
                    <h2 className="text-lg font-semibold mb-4">게시판 목록</h2>
                    {boardsLoading ? (
                        <p>로딩 중...</p>
                    ) : (
                        <div className="space-y-2">
                            <p className="text-sm text-gray-600 mb-2">
                                전체: {boards?.totalCount}건
                            </p>
                            <div className="max-h-96 overflow-y-auto space-y-2">
                                {boards?.boards.map((board) => (
                                    <div
                                        key={board.boardId}
                                        className={`p-3 border rounded cursor-pointer hover:bg-gray-50 ${
                                            selectedBoardId === board.boardId
                                                ? 'border-blue-500 bg-blue-50'
                                                : ''
                                        }`}
                                        onClick={() => setSelectedBoardId(board.boardId)}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <p className="font-medium flex-1">{board.boardTitle}</p>
                                            {board.hasAnswer && (
                                                <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                                                    답변완료
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex justify-between text-sm text-gray-600">
                                            <span>{board.boardAuthor}</span>
                                            <span>
                                                조회 {board.boardViewCount} | {board.regDate}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* 게시판 상세 */}
                <div className="p-4 bg-white rounded-lg shadow">
                    <h2 className="text-lg font-semibold mb-4">게시판 상세</h2>
                    {!selectedBoardId ? (
                        <p className="text-gray-500">게시글을 선택해주세요.</p>
                    ) : detailLoading ? (
                        <p>로딩 중...</p>
                    ) : boardDetail ? (
                        <div className="space-y-4">
                            <div>
                                <h3 className="text-lg font-semibold">{boardDetail.boardTitle}</h3>
                                <div className="flex gap-4 text-sm text-gray-600 mt-2">
                                    <span>{boardDetail.boardAuthor}</span>
                                    <span>조회 {boardDetail.boardViewCount}</span>
                                    <span>{boardDetail.regDate}</span>
                                </div>
                            </div>

                            <div className="border-t pt-4">
                                <div
                                    className="prose"
                                    dangerouslySetInnerHTML={{ __html: boardDetail.boardContent }}
                                />
                            </div>

                            {/* 첨부파일 */}
                            {boardDetail.files && boardDetail.files.length > 0 && (
                                <div className="border-t pt-4">
                                    <h4 className="text-sm font-medium mb-2">첨부파일</h4>
                                    <div className="space-y-1">
                                        {boardDetail.files.map((file) => (
                                            <div key={file.fileId} className="text-sm text-blue-600">
                                                {file.fileName} ({file.fileSize} bytes)
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* 답변 */}
                            {boardDetail.answer ? (
                                <div className="border-t pt-4 bg-gray-50 p-4 rounded">
                                    <h4 className="text-sm font-medium mb-2">답변</h4>
                                    <div className="text-sm text-gray-600 mb-2">
                                        {boardDetail.answer.answerAuthor} |{' '}
                                        {boardDetail.answer.regDate}
                                    </div>
                                    <div className="prose">
                                        {boardDetail.answer.answerContent}
                                    </div>
                                </div>
                            ) : (
                                <div className="border-t pt-4">
                                    <button
                                        className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-400"
                                        onClick={handleInsertAnswer}
                                        disabled={isAnswering}
                                    >
                                        {isAnswering ? '답변 등록 중...' : '답변 등록'}
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <p className="text-red-500">데이터를 불러올 수 없습니다.</p>
                    )}
                </div>
            </div>
        </div>
    );
}




