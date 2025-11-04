'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    getBoardList,
    getBoardDetail,
    createBoardPost,
    updateCmsBoard,
    insertAnswer,
    updateAnswer,
    downloadBoardFile,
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
    lists: (params?: Partial<GetBoardListParams>) => [...boardKeys.all, 'list', params] as const,
    detail: (params: GetBoardDetailParams) => [...boardKeys.all, 'detail', params] as const,
};

// ============================================================================
// Queries
// ============================================================================

/**
 * 게시판 목록 조회 Query
 */
export const useGetBoardList = (params: GetBoardListParams, enabled: boolean = true) => {
    return useQuery({
        queryKey: boardKeys.lists(params),
        queryFn: () => getBoardList(params),
        enabled,
    });
};

/**
 * 게시판 상세 조회 Query
 */
export const useGetBoardDetail = (params: GetBoardDetailParams, enabled: boolean = true) => {
    return useQuery({
        queryKey: boardKeys.detail(params),
        queryFn: () => getBoardDetail(params),
        enabled: enabled && !!params.boardId,
    });
};

// ============================================================================
// Mutations
// ============================================================================

/**
 * 게시판 내용 삽입 Mutation
 */
export const useCreateBoardPost = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: CreateBoardPostParams) => createBoardPost(params),
        onSuccess: (data, variables) => {
            // 게시판 목록 쿼리 무효화
            queryClient.invalidateQueries({
                queryKey: boardKeys.lists({ 
                    siteCodeId: variables.siteCodeId.toString(), 
                    boardType: variables.boardType.toString() 
                }),
            });
        },
    });
};

/**
 * 게시판 수정 Mutation
 */
export const useUpdateCmsBoard = () => {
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
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateAnswerParams) => updateAnswer(params),
        onSuccess: (data, variables) => {
            // 게시판 목록 및 상세 쿼리 무효화
            queryClient.invalidateQueries({ queryKey: boardKeys.lists() });
            queryClient.invalidateQueries({
                queryKey: boardKeys.detail({ boardId: variables.boardId }),
            });
        },
    });
};

/**
 * 게시판 파일 다운로드 Mutation
 */
export const useDownloadBoardFile = () => {
    return useMutation({
        mutationFn: (params: DownloadBoardFileParams) => downloadBoardFile(params),
        onSuccess: (blob, variables) => {
            // Blob을 다운로드
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            
            // 파일명 추출 (응답 헤더에서 가져오는 게 이상적이지만, 임시로 기본값 사용)
            link.download = `file_${variables.fileId || variables.groupId || 'download'}`;
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        },
    });
};



