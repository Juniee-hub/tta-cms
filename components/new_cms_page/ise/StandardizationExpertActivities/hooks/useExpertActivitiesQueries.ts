'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useIseExpertActivitiesApi } from '../api/expertActivities';
import type {
    GetExpertsOrganMngListParams,
    GetExpertsOrganMngDetailParams,
    UpdateExpertsOrganMngListParams,
    GetAnnualApplicationPeriodParams,
    InsertAnnualApplicationPeriodParams,
} from '../api/expertActivities';

/**
 * ISE CMS 표준화 전문가 활동 React Query Hooks
 */

// ============================================================================
// 전문가 소속기관 관리
// ============================================================================

/**
 * 전문가소속기관 목록 조회 Query
 */
export const useGetExpertsOrganMngList = (params?: GetExpertsOrganMngListParams) => {
    const api = useIseExpertActivitiesApi();

    return useQuery({
        queryKey: ['expertsOrganMngList', params],
        queryFn: () => api.getExpertsOrganMngList(params),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 전문가소속기관 상세 조회 Query
 */
export const useGetExpertsOrganMngDetail = (params: GetExpertsOrganMngDetailParams) => {
    const api = useIseExpertActivitiesApi();

    return useQuery({
        queryKey: ['expertsOrganMngDetail', params.expUnitOrgUptReqSeq],
        queryFn: () => api.getExpertsOrganMngDetail(params),
        enabled: !!params.expUnitOrgUptReqSeq,
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 전문가소속기관 목록 수정 Mutation
 */
export const useUpdateExpertsOrganMngList = () => {
    const api = useIseExpertActivitiesApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateExpertsOrganMngListParams) => api.updateExpertsOrganMngList(params),
        onSuccess: () => {
            // 목록 조회 쿼리 무효화하여 재조회
            queryClient.invalidateQueries({ queryKey: ['expertsOrganMngList'] });
        },
    });
};

// ============================================================================
// 연간 접수기간 설정
// ============================================================================

/**
 * 연간접수기간 조회 Query
 */
export const useGetAnnualApplicationPeriod = (params: GetAnnualApplicationPeriodParams) => {
    const api = useIseExpertActivitiesApi();

    return useQuery({
        queryKey: ['annualApplicationPeriod', params.confYy],
        queryFn: () => api.getAnnualApplicationPeriod(params),
        enabled: !!params.confYy && params.confYy !== '선택',
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 연간접수기간 삽입/수정 Mutation
 */
export const useInsertAnnualApplicationPeriod = () => {
    const api = useIseExpertActivitiesApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertAnnualApplicationPeriodParams) => api.insertAnnualApplicationPeriod(params),
        onSuccess: (_, variables) => {
            // 해당 연도의 조회 쿼리 무효화하여 재조회
            queryClient.invalidateQueries({ queryKey: ['annualApplicationPeriod', variables.confYy] });
        },
    });
};
