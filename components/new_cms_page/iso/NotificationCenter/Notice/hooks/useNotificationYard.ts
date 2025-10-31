'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import notificationYardApi, {
    BoardListParams,
    BoardDetailParams,
    InsertBoardParams,
    DeleteBoardParams,
} from '../api/type';

// 게시판 목록 조회 훅
export const useBoardList = (params?: BoardListParams) => {
    return useQuery({
        queryKey: ['notificationYard', 'boardList', params],
        queryFn: () => notificationYardApi.getBoardList(params),
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 게시판 상세 조회 훅
export const useBoardDetail = (params: BoardDetailParams) => {
    return useQuery({
        queryKey: ['notificationYard', 'boardDetail', params.boardId],
        queryFn: () => notificationYardApi.getBoardDetail(params),
        enabled: !!params.boardId,
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 게시판 생성 훅
export const useInsertBoard = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertBoardParams) => notificationYardApi.insertBoard(params),
        onSuccess: () => {
            // 게시판 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['notificationYard', 'boardList'] });
            console.log('✅ 게시판 생성 성공 - 목록 캐시 무효화');
        },
        onError: (error) => {
            console.error('❌ 게시판 생성 실패:', error);
        },
    });
};

// 게시판 삭제 훅
export const useDeleteBoard = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: DeleteBoardParams) => notificationYardApi.deleteBoard(params),
        onSuccess: () => {
            // 게시판 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['notificationYard', 'boardList'] });
            console.log('✅ 게시판 삭제 성공 - 목록 캐시 무효화');
        },
        onError: (error) => {
            console.error('❌ 게시판 삭제 실패:', error);
        },
    });
};

