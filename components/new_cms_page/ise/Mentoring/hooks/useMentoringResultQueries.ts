'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    useIseMentoringResultApi,
    type GetResultListParams,
    type GetResultDetailParams,
    type UpdateResultListParams,
} from '../api/mentoringResult';

/**
 * ISE CMS 멘토링 관리 -> 결과 관리 React Query Hooks
 */

// ============================================================================
// Query Keys
// ============================================================================

export const mentoringResultKeys = {
    all: ['ise', 'mentoring', 'result'] as const,
    lists: (params?: GetResultListParams) => [...mentoringResultKeys.all, 'list', params] as const,
    detail: (params: GetResultDetailParams) => [...mentoringResultKeys.all, 'detail', params] as const,
};

// ============================================================================
// Queries
// ============================================================================

/**
 * 결과 목록 조회 Query
 */
export const useGetResultList = (params?: GetResultListParams) => {
    const { getResultList } = useIseMentoringResultApi();

    return useQuery({
        queryKey: mentoringResultKeys.lists(params),
        queryFn: () => getResultList(params),
    });
};

/**
 * 결과 상세 조회 Query
 */
export const useGetResultDetail = (params: GetResultDetailParams, enabled = true) => {
    const { getResultDetail } = useIseMentoringResultApi();

    return useQuery({
        queryKey: mentoringResultKeys.detail(params),
        queryFn: () => getResultDetail(params),
        enabled: enabled && !!params.mtrgResultSeq,
    });
};

// ============================================================================
// Mutations
// ============================================================================

/**
 * 결과 목록 수정 Mutation
 */
export const useUpdateResultList = () => {
    const { updateResultList } = useIseMentoringResultApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateResultListParams) => updateResultList(params),
        onSuccess: (data, variables) => {
            // 목록 쿼리 무효화
            queryClient.invalidateQueries({ queryKey: mentoringResultKeys.lists() });
            // 상세 쿼리들 무효화
            variables.updateResultList.forEach((item) => {
                queryClient.invalidateQueries({
                    queryKey: mentoringResultKeys.detail({ mtrgResultSeq: String(item.mtrgResultSeq) }),
                });
            });
        },
    });
};

