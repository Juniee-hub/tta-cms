'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    useIseMemberApi,
    type GetAdminListParams,
    type GetCMSExpertListParams,
    type GetCMSExpertDetailParams,
    type GetCMSExpertHistoryListParams,
    type UpdateCMSExpertListParams,
    type DownExcelCMSExpertListParams,
} from '../api/member';

/**
 * ISE CMS 회원관리 React Query Hooks
 */

// ============================================================================
// Query Keys
// ============================================================================

export const memberKeys = {
    all: ['ise', 'member'] as const,
    admins: (params?: GetAdminListParams) => [...memberKeys.all, 'admins', params] as const,
    experts: (params?: GetCMSExpertListParams) => [...memberKeys.all, 'experts', params] as const,
    expertDetail: (params: GetCMSExpertDetailParams) => [...memberKeys.all, 'expert', params] as const,
    expertHistories: (params: GetCMSExpertHistoryListParams) => [...memberKeys.all, 'expertHistories', params] as const,
};

// ============================================================================
// Queries
// ============================================================================

/**
 * 관리자 목록 조회 Query
 */
export const useGetAdminList = (params?: GetAdminListParams) => {
    const { getAdminList } = useIseMemberApi();

    return useQuery({
        queryKey: memberKeys.admins(params),
        queryFn: () => getAdminList(params),
    });
};

/**
 * 전문가 목록 조회 Query
 */
export const useGetCMSExpertList = (params?: GetCMSExpertListParams) => {
    const { getCMSExpertList } = useIseMemberApi();

    return useQuery({
        queryKey: memberKeys.experts(params),
        queryFn: () => getCMSExpertList(params),
    });
};

/**
 * 전문가 상세 조회 Query
 */
export const useGetCMSExpertDetail = (params: GetCMSExpertDetailParams) => {
    const { getCMSExpertDetail } = useIseMemberApi();

    return useQuery({
        queryKey: memberKeys.expertDetail(params),
        queryFn: () => getCMSExpertDetail(params),
        enabled: !!params.expertId,
    });
};

/**
 * 전문가 이력 목록 조회 Query
 */
export const useGetCMSExpertHistoryList = (params: GetCMSExpertHistoryListParams) => {
    const { getCMSExpertHistoryList } = useIseMemberApi();

    return useQuery({
        queryKey: memberKeys.expertHistories(params),
        queryFn: () => getCMSExpertHistoryList(params),
        enabled: !!params.expertId,
    });
};

// ============================================================================
// Mutations
// ============================================================================

/**
 * 전문가 목록 수정 Mutation
 */
export const useUpdateCMSExpertList = () => {
    const { updateCMSExpertList } = useIseMemberApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateCMSExpertListParams) => updateCMSExpertList(params),
        onSuccess: (data, variables) => {
            // 전문가 목록 쿼리 무효화
            queryClient.invalidateQueries({ queryKey: memberKeys.experts() });
            // 해당 전문가 상세 쿼리 무효화
            queryClient.invalidateQueries({
                queryKey: memberKeys.expertDetail({ expertId: variables.expertId }),
            });
            // 전문가 이력 쿼리 무효화
            queryClient.invalidateQueries({
                queryKey: memberKeys.expertHistories({ expertId: variables.expertId }),
            });
        },
    });
};

/**
 * 전문가 목록 엑셀 다운로드 Mutation
 */
export const useDownExcelCMSExpertList = () => {
    const { downExcelCMSExpertList } = useIseMemberApi();

    return useMutation({
        mutationFn: (params?: DownExcelCMSExpertListParams) => downExcelCMSExpertList(params),
        onSuccess: (data) => {
            // Blob을 다운로드
            const url = window.URL.createObjectURL(data);
            const link = document.createElement('a');
            link.href = url;
            link.download = `전문가목록_${new Date().toISOString().split('T')[0]}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        },
    });
};



