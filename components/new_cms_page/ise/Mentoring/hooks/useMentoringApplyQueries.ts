'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useIseMentoringApplyApi } from '../api/mentoringApply';
import type {
    GetApplyListParams,
    GetApplyDetailParams,
    DownExcelApplyListParams,
    UpdateApplyListParams,
} from '../api/mentoringApply';

/**
 * ISE CMS 멘토링 신청 관리 React Query Hooks
 */

/**
 * 신청 목록 조회 Query
 */
export const useGetApplyList = (params?: GetApplyListParams) => {
    const api = useIseMentoringApplyApi();

    return useQuery({
        queryKey: ['mentoringApplyList', params],
        queryFn: () => api.getApplyList(params),
        staleTime: 5 * 60 * 1000, // 5분
        retry: (failureCount, error: any) => {
            // 401 에러(인증 실패)인 경우 재시도하지 않음
            if (error?.response?.status === 401) {
                return false;
            }
            // 그 외의 경우 최대 3번까지 재시도
            return failureCount < 3;
        },
    });
};

/**
 * 신청 상세 조회 Query
 */
export const useGetApplyDetail = (params: GetApplyDetailParams) => {
    const api = useIseMentoringApplyApi();

    return useQuery({
        queryKey: ['mentoringApplyDetail', params.mtrgReqSeq],
        queryFn: () => api.getApplyDetail(params),
        enabled: !!params.mtrgReqSeq,
        staleTime: 5 * 60 * 1000, // 5분
        retry: (failureCount, error: any) => {
            // 401 에러(인증 실패)인 경우 재시도하지 않음
            if (error?.response?.status === 401) {
                return false;
            }
            // 그 외의 경우 최대 3번까지 재시도
            return failureCount < 3;
        },
    });
};

/**
 * 신청 목록 엑셀 다운로드 Mutation
 */
export const useDownExcelApplyList = () => {
    const api = useIseMentoringApplyApi();

    return useMutation({
        mutationFn: (params?: DownExcelApplyListParams) => api.downExcelApplyList(params),
        onSuccess: (blob) => {
            // Blob을 다운로드
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            
            // 파일명 생성
            const timestamp = new Date().toISOString().split('T')[0];
            link.download = `멘토링_신청_목록_${timestamp}.xlsx`;
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        },
    });
};

/**
 * 멘토 목록 조회 Query
 */
export const useGetMentorList = () => {
    const api = useIseMentoringApplyApi();

    return useQuery({
        queryKey: ['mentorList'],
        queryFn: () => api.getMentorList(),
        staleTime: 10 * 60 * 1000, // 10분 - 멘토 목록은 자주 변경되지 않음
        retry: (failureCount, error: any) => {
            // 401 에러(인증 실패)인 경우 재시도하지 않음
            if (error?.response?.status === 401) {
                return false;
            }
            // 그 외의 경우 최대 3번까지 재시도
            return failureCount < 3;
        },
    });
};

/**
 * 목표 표준화 기구 목록 조회 Query
 */
export const useGetTargetStndOrgList = () => {
    const api = useIseMentoringApplyApi();

    return useQuery({
        queryKey: ['targetStndOrgList'],
        queryFn: () => api.getTargetStndOrgList(),
        staleTime: 10 * 60 * 1000, // 10분 - 표준화 기구 목록은 자주 변경되지 않음
        retry: (failureCount, error: any) => {
            // 401 에러(인증 실패)인 경우 재시도하지 않음
            if (error?.response?.status === 401) {
                return false;
            }
            // 그 외의 경우 최대 3번까지 재시도
            return failureCount < 3;
        },
    });
};

/**
 * 신청 목록 수정 Mutation
 */
export const useUpdateApplyList = () => {
    const api = useIseMentoringApplyApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateApplyListParams) => api.updateApplyList(params),
        onSuccess: () => {
            // 목록 조회 쿼리 무효화하여 재조회
            queryClient.invalidateQueries({ queryKey: ['mentoringApplyList'] });
        },
    });
};


