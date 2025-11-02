'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    useIseCategoryManagementApi,
    type GetStandardOrgListParams,
    type GetStandardOrgDetailParams,
    type InsertStandardOrgListParams,
    type UpdateStandardOrgParams,
    type DownExcelStandardOrgListParams,
} from '../api/categoryManagement';

/**
 * ISE CMS 카테고리 관리 -> 활동표준화기구 React Query Hooks
 */

// ============================================================================
// Query Keys
// ============================================================================

export const categoryManagementKeys = {
    all: ['ise', 'category', 'standardOrg'] as const,
    lists: (params?: GetStandardOrgListParams) => [...categoryManagementKeys.all, 'list', params] as const,
    detail: (params: GetStandardOrgDetailParams) => [...categoryManagementKeys.all, 'detail', params] as const,
};

// ============================================================================
// Queries
// ============================================================================

/**
 * 활동표준화기구 목록 조회 Query
 */
export const useGetStandardOrgList = (params?: GetStandardOrgListParams) => {
    const { getStandardOrgList } = useIseCategoryManagementApi();

    return useQuery({
        queryKey: categoryManagementKeys.lists(params),
        queryFn: () => getStandardOrgList(params),
    });
};

/**
 * 활동표준화기구 상세 조회 Query
 */
export const useGetStandardOrgDetail = (params: GetStandardOrgDetailParams) => {
    const { getStandardOrgDetail } = useIseCategoryManagementApi();

    return useQuery({
        queryKey: categoryManagementKeys.detail(params),
        queryFn: () => getStandardOrgDetail(params),
        enabled: !!params.orgId,
    });
};

// ============================================================================
// Mutations
// ============================================================================

/**
 * 활동표준화기구 삽입 Mutation
 */
export const useInsertStandardOrgList = () => {
    const { insertStandardOrgList } = useIseCategoryManagementApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertStandardOrgListParams) => insertStandardOrgList(params),
        onSuccess: () => {
            // 목록 쿼리 무효화
            queryClient.invalidateQueries({ queryKey: categoryManagementKeys.lists() });
        },
    });
};

/**
 * 활동표준화기구 수정 Mutation
 */
export const useUpdateStandardOrg = () => {
    const { updateStandardOrg } = useIseCategoryManagementApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateStandardOrgParams) => updateStandardOrg(params),
        onSuccess: (data, variables) => {
            // 목록 쿼리 무효화
            queryClient.invalidateQueries({ queryKey: categoryManagementKeys.lists() });
            // 해당 상세 쿼리 무효화
            queryClient.invalidateQueries({
                queryKey: categoryManagementKeys.detail({ orgId: variables.orgId }),
            });
        },
    });
};

/**
 * 활동표준화기구 목록 엑셀 다운로드 Mutation
 */
export const useDownExcelStandardOrgList = () => {
    const { downExcelStandardOrgList } = useIseCategoryManagementApi();

    return useMutation({
        mutationFn: (params?: DownExcelStandardOrgListParams) => downExcelStandardOrgList(params),
        onSuccess: (data) => {
            // Blob을 다운로드
            const url = window.URL.createObjectURL(data);
            const link = document.createElement('a');
            link.href = url;
            link.download = `활동표준화기구목록_${new Date().toISOString().split('T')[0]}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        },
    });
};


