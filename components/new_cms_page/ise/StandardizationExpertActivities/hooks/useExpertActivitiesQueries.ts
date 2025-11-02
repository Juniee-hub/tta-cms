'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    useIseExpertActivitiesApi,
    type GetExpertsOrganMngListParams,
    type GetExpertsOrganMngDetailParams,
    type UpdateExpertsOrganMngListParams,
    type InsertAnnualApplicationPeriodParams,
} from '../api/expertActivities';

/**
 * ISE CMS 표준화 전문가 활동 React Query Hooks
 */

// ============================================================================
// Query Keys
// ============================================================================

export const expertActivitiesKeys = {
    all: ['ise', 'standardExpertAct'] as const,
    // 전문가 소속기간 관리
    organMng: {
        all: ['ise', 'standardExpertAct', 'organMng'] as const,
        lists: (params?: GetExpertsOrganMngListParams) => [...expertActivitiesKeys.organMng.all, 'list', params] as const,
        detail: (params: GetExpertsOrganMngDetailParams) => [...expertActivitiesKeys.organMng.all, 'detail', params] as const,
    },
    // 연간 접수기간 설정
    annualPeriod: {
        all: ['ise', 'standardExpertAct', 'annualPeriod'] as const,
        list: () => [...expertActivitiesKeys.annualPeriod.all, 'list'] as const,
    },
};

// ============================================================================
// Queries - 전문가 소속기간 관리
// ============================================================================

/**
 * 전문가소속기관 목록 조회 Query
 */
export const useGetExpertsOrganMngList = (params?: GetExpertsOrganMngListParams) => {
    const { getExpertsOrganMngList } = useIseExpertActivitiesApi();

    return useQuery({
        queryKey: expertActivitiesKeys.organMng.lists(params),
        queryFn: () => getExpertsOrganMngList(params),
    });
};

/**
 * 전문가소속기관 상세 조회 Query
 */
export const useGetExpertsOrganMngDetail = (params: GetExpertsOrganMngDetailParams) => {
    const { getExpertsOrganMngDetail } = useIseExpertActivitiesApi();

    return useQuery({
        queryKey: expertActivitiesKeys.organMng.detail(params),
        queryFn: () => getExpertsOrganMngDetail(params),
        enabled: !!params.organMngId,
    });
};

// ============================================================================
// Mutations - 전문가 소속기간 관리
// ============================================================================

/**
 * 전문가소속기관 목록 수정 Mutation
 */
export const useUpdateExpertsOrganMngList = () => {
    const { updateExpertsOrganMngList } = useIseExpertActivitiesApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateExpertsOrganMngListParams) => updateExpertsOrganMngList(params),
        onSuccess: (data, variables) => {
            // 목록 쿼리 무효화
            queryClient.invalidateQueries({ queryKey: expertActivitiesKeys.organMng.lists() });
            // 해당 상세 쿼리 무효화
            queryClient.invalidateQueries({
                queryKey: expertActivitiesKeys.organMng.detail({ organMngId: variables.organMngId }),
            });
        },
    });
};

// ============================================================================
// Queries - 연간 접수기간 설정
// ============================================================================

/**
 * 연간접수기간 조회 Query
 */
export const useGetAnnualApplicationPeriod = () => {
    const { getAnnualApplicationPeriod } = useIseExpertActivitiesApi();

    return useQuery({
        queryKey: expertActivitiesKeys.annualPeriod.list(),
        queryFn: () => getAnnualApplicationPeriod(),
    });
};

// ============================================================================
// Mutations - 연간 접수기간 설정
// ============================================================================

/**
 * 연간접수기간 삽입/수정 Mutation
 */
export const useInsertAnnualApplicationPeriod = () => {
    const { insertAnnualApplicationPeriod } = useIseExpertActivitiesApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertAnnualApplicationPeriodParams) => insertAnnualApplicationPeriod(params),
        onSuccess: () => {
            // 연간 접수기간 목록 쿼리 무효화
            queryClient.invalidateQueries({ queryKey: expertActivitiesKeys.annualPeriod.list() });
        },
    });
};


