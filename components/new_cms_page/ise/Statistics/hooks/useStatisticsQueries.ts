'use client';

import { useQuery } from '@tanstack/react-query';
import { useIseStatisticsApi, type GetStatisticsParams } from '../api/statistics';

/**
 * ISE CMS 통계관리 React Query Hooks
 */

// ============================================================================
// Query Keys
// ============================================================================

export const statisticsKeys = {
    all: ['ise', 'statistics'] as const,
    years: () => [...statisticsKeys.all, 'years'] as const,
    demand: (params?: GetStatisticsParams) => [...statisticsKeys.all, 'demand', params] as const,
    expense: (params?: GetStatisticsParams) => [...statisticsKeys.all, 'expense', params] as const,
    expert: (params?: GetStatisticsParams) => [...statisticsKeys.all, 'expert', params] as const,
    expertSupport: (params?: GetStatisticsParams) => [...statisticsKeys.all, 'expertSupport', params] as const,
    mentoring: (params?: GetStatisticsParams) => [...statisticsKeys.all, 'mentoring', params] as const,
    result: (params?: GetStatisticsParams) => [...statisticsKeys.all, 'result', params] as const,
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
export const useGetDemandGraph = (params?: GetStatisticsParams) => {
    const { getDemandGraph } = useIseStatisticsApi();

    return useQuery({
        queryKey: statisticsKeys.demand(params),
        queryFn: () => getDemandGraph(params),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 출장 경비 사전사후 통계 Query
 */
export const useGetExpenseGraph = (params?: GetStatisticsParams) => {
    const { getExpenseGraph } = useIseStatisticsApi();

    return useQuery({
        queryKey: statisticsKeys.expense(params),
        queryFn: () => getExpenseGraph(params),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 전문가 통계 Query
 */
export const useGetExpertGraph = (params?: GetStatisticsParams) => {
    const { getExpertGraph } = useIseStatisticsApi();

    return useQuery({
        queryKey: statisticsKeys.expert(params),
        queryFn: () => getExpertGraph(params),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 전문가 지원 통계 Query
 */
export const useGetExpertSupportGraph = (params?: GetStatisticsParams) => {
    const { getExpertSupportGraph } = useIseStatisticsApi();

    return useQuery({
        queryKey: statisticsKeys.expertSupport(params),
        queryFn: () => getExpertSupportGraph(params),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 멘토링 통계 Query
 */
export const useGetMentoringGraph = (params?: GetStatisticsParams) => {
    const { getMentoringGraph } = useIseStatisticsApi();

    return useQuery({
        queryKey: statisticsKeys.mentoring(params),
        queryFn: () => getMentoringGraph(params),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 결과 보고서 통계 Query
 */
export const useGetResultGraph = (params?: GetStatisticsParams) => {
    const { getResultGraph } = useIseStatisticsApi();

    return useQuery({
        queryKey: statisticsKeys.result(params),
        queryFn: () => getResultGraph(params),
        staleTime: 5 * 60 * 1000, // 5분
    });
};



