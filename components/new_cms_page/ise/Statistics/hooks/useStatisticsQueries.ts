'use client';

import { useQuery } from '@tanstack/react-query';
import { useIseStatisticsApi, type GetDemandGraphParams, type GetExpenseGraphParams, type GetExpertSupportGraphParams } from '../api/statistics';

/**
 * ISE CMS 통계관리 React Query Hooks
 */

// ============================================================================
// Query Keys
// ============================================================================

export const statisticsKeys = {
    all: ['ise', 'statistics'] as const,
    years: () => [...statisticsKeys.all, 'years'] as const,
    demand: (params?: GetDemandGraphParams) => [...statisticsKeys.all, 'demand', params] as const,
    expense: (params?: GetExpenseGraphParams) => [...statisticsKeys.all, 'expense', params] as const,
    expert: () => [...statisticsKeys.all, 'expert'] as const,
    expertSupport: (params?: GetExpertSupportGraphParams) => [...statisticsKeys.all, 'expertSupport', params] as const,
    mentoring: () => [...statisticsKeys.all, 'mentoring'] as const,
    result: () => [...statisticsKeys.all, 'result'] as const,
};

// ============================================================================
// Queries
// ============================================================================

/**
 * 년도 목록 조회 Query
 */
export const useGetCmsYearList = () => {
    const { getCmsYearList } = useIseStatisticsApi();

    return useQuery({
        queryKey: statisticsKeys.years(),
        queryFn: () => getCmsYearList(),
        staleTime: 10 * 60 * 1000, // 10분
        gcTime: 30 * 60 * 1000, // 30분
    });
};

/**
 * 수요조사 통계 Query
 */
export const useGetDemandGraph = (params?: GetDemandGraphParams, enabled: boolean = true) => {
    const { getDemandGraph } = useIseStatisticsApi();

    return useQuery({
        queryKey: statisticsKeys.demand(params),
        queryFn: () => getDemandGraph(params),
        staleTime: 5 * 60 * 1000, // 5분
        enabled,
    });
};

/**
 * 출장 경비 사전사후 통계 Query
 */
export const useGetExpenseGraph = (params?: GetExpenseGraphParams, enabled: boolean = true) => {
    const { getExpenseGraph } = useIseStatisticsApi();

    return useQuery({
        queryKey: statisticsKeys.expense(params),
        queryFn: () => getExpenseGraph(params),
        staleTime: 5 * 60 * 1000, // 5분
        enabled,
    });
};

/**
 * 전문가 통계 Query
 */
export const useGetExpertGraph = () => {
    const { getExpertGraph } = useIseStatisticsApi();

    return useQuery({
        queryKey: statisticsKeys.expert(),
        queryFn: () => getExpertGraph(),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 전문가 지원 통계 Query
 */
export const useGetExpertSupportGraph = (params?: GetExpertSupportGraphParams, enabled: boolean = true) => {
    const { getExpertSupportGraph } = useIseStatisticsApi();

    return useQuery({
        queryKey: statisticsKeys.expertSupport(params),
        queryFn: () => getExpertSupportGraph(params),
        staleTime: 5 * 60 * 1000, // 5분
        enabled,
    });
};

/**
 * 멘토링 통계 Query
 */
export const useGetMentoringGraph = () => {
    const { getMentoringGraph } = useIseStatisticsApi();

    return useQuery({
        queryKey: statisticsKeys.mentoring(),
        queryFn: () => getMentoringGraph(),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 결과 보고서 통계 Query
 */
export const useGetResultGraph = () => {
    const { getResultGraph } = useIseStatisticsApi();

    return useQuery({
        queryKey: statisticsKeys.result(),
        queryFn: () => getResultGraph(),
        staleTime: 5 * 60 * 1000, // 5분
    });
};



