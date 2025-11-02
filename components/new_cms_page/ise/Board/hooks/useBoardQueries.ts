'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    useIseBoardApi,
    type GetBoardListParams,
    type GetBoardDetailParams,
    type CreateBoardPostParams,
    type UpdateCmsBoardParams,
    type InsertAnswerParams,
    type UpdateAnswerParams,
    type DownloadBoardFileParams,
} from '../api/board';

/**
 * ISE CMS 알림마당 React Query Hooks
 */

// ============================================================================
// Query Keys
// ============================================================================

export const boardKeys = {
    all: ['ise', 'board'] as const,
    lists: (params?: GetBoardListParams) => [...boardKeys.all, 'list', params] as const,
    detail: (params: GetBoardDetailParams) => [...boardKeys.all, 'detail', params] as const,
};

// ============================================================================
// Queries
// ============================================================================

/**
 * 게시판 목록 조회 Query
 */
export const useGetBoardList = (params?: GetBoardListParams) => {
    const { getBoardList } = useIseBoardApi();

    return useQuery({
        queryKey: boardKeys.lists(params),
        queryFn: () => getBoardList(params),
    });
};

/**
 * 게시판 상세 조회 Query
 */
export const useGetBoardDetail = (params: GetBoardDetailParams) => {
    const { getBoardDetail } = useIseBoardApi();

    return useQuery({
        queryKey: boardKeys.detail(params),
        queryFn: () => getBoardDetail(params),
        enabled: !!params.boardId,
    });
};

// ============================================================================
// Mutations
// ============================================================================

/**
 * 게시판 내용 삽입 Mutation
 */
export const useCreateBoardPost = () => {
    const { createBoardPost } = useIseBoardApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: CreateBoardPostParams) => createBoardPost(params),
        onSuccess: (data, variables) => {
            // 게시판 목록 쿼리 무효화
            queryClient.invalidateQueries({
                queryKey: boardKeys.lists({ boardType: variables.boardType }),
            });
        },
    });
};

/**
 * 게시판 수정 Mutation
 */
export const useUpdateCmsBoard = () => {
    const { updateCmsBoard } = useIseBoardApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateCmsBoardParams) => updateCmsBoard(params),
        onSuccess: (data, variables) => {
            // 게시판 목록 쿼리 무효화
            queryClient.invalidateQueries({ queryKey: boardKeys.lists() });
            // 해당 게시판 상세 쿼리 무효화
            queryClient.invalidateQueries({
                queryKey: boardKeys.detail({ boardId: variables.boardId }),
            });
        },
    });
};

/**
 * 답변 삽입 Mutation
 */
export const useInsertAnswer = () => {
    const { insertAnswer } = useIseBoardApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertAnswerParams) => insertAnswer(params),
        onSuccess: (data, variables) => {
            // 게시판 목록 쿼리 무효화
            queryClient.invalidateQueries({ queryKey: boardKeys.lists() });
            // 해당 게시판 상세 쿼리 무효화
            queryClient.invalidateQueries({
                queryKey: boardKeys.detail({ boardId: variables.boardId }),
            });
        },
    });
};

/**
 * 답변 수정 Mutation
 */
export const useUpdateAnswer = () => {
    const { updateAnswer } = useIseBoardApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateAnswerParams) => updateAnswer(params),
        onSuccess: () => {
            // 게시판 목록 및 상세 쿼리 무효화
            queryClient.invalidateQueries({ queryKey: boardKeys.lists() });
            queryClient.invalidateQueries({ queryKey: boardKeys.all });
        },
    });
};

/**
 * 게시판 파일 다운로드 Mutation
 */
export const useDownloadBoardFile = () => {
    const { downloadBoardFile } = useIseBoardApi();

    return useMutation({
        mutationFn: (params: DownloadBoardFileParams) => downloadBoardFile(params),
        onSuccess: (data, variables) => {
            // Blob을 다운로드
            const url = window.URL.createObjectURL(data);
            const link = document.createElement('a');
            link.href = url;
            link.download = variables.fileName || 'download';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        },
    });
};



