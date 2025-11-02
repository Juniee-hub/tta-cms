'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    useIseMentoringManagementApi,
    type GetPlanListParams,
    type GetPlanDetailParams,
    type UpdatePlanListParams,
    type DownExcelPlanListParams,
} from '../api/mentoringManagement';

/**
 * ISE CMS 멘토링 관리 -> 계획 관리 React Query Hooks
 */

// ============================================================================
// Query Keys
// ============================================================================

export const mentoringManagementKeys = {
    all: ['ise', 'mentoring', 'plan'] as const,
    lists: (params?: GetPlanListParams) => [...mentoringManagementKeys.all, 'list', params] as const,
    detail: (params: GetPlanDetailParams) => [...mentoringManagementKeys.all, 'detail', params] as const,
};

// ============================================================================
// Queries
// ============================================================================

/**
 * 계획 목록 조회 Query
 */
export const useGetPlanList = (params?: GetPlanListParams) => {
    const { getPlanList } = useIseMentoringManagementApi();

    return useQuery({
        queryKey: mentoringManagementKeys.lists(params),
        queryFn: () => getPlanList(params),
    });
};

/**
 * 계획 상세 조회 Query
 */
export const useGetPlanDetail = (params: GetPlanDetailParams) => {
    const { getPlanDetail } = useIseMentoringManagementApi();

    return useQuery({
        queryKey: mentoringManagementKeys.detail(params),
        queryFn: () => getPlanDetail(params),
        enabled: !!params.planId,
    });
};

// ============================================================================
// Mutations
// ============================================================================

/**
 * 계획 목록 수정 Mutation
 */
export const useUpdatePlanList = () => {
    const { updatePlanList } = useIseMentoringManagementApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdatePlanListParams) => updatePlanList(params),
        onSuccess: (data, variables) => {
            // 목록 쿼리 무효화
            queryClient.invalidateQueries({ queryKey: mentoringManagementKeys.lists() });
            // 해당 상세 쿼리 무효화
            queryClient.invalidateQueries({
                queryKey: mentoringManagementKeys.detail({ planId: variables.planId }),
            });
        },
    });
};

/**
 * 계획 목록 엑셀 다운로드 Mutation
 */
export const useDownExcelPlanList = () => {
    const { downExcelPlanList } = useIseMentoringManagementApi();

    return useMutation({
        mutationFn: (params?: DownExcelPlanListParams) => downExcelPlanList(params),
        onSuccess: (data) => {
            // Blob을 다운로드
            const url = window.URL.createObjectURL(data);
            const link = document.createElement('a');
            link.href = url;
            link.download = `멘토링계획목록_${new Date().toISOString().split('T')[0]}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        },
    });
};


