'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useIseExpertActivitiesApi } from '../api/expertActivities';
import type {
    GetExpertsOrganMngListParams,
    GetExpertsOrganMngDetailParams,
    UpdateExpertsOrganMngListParams,
    GetAnnualApplicationPeriodParams,
    InsertAnnualApplicationPeriodParams,
    GetTripChangeApplicationListParams,
    UpdateTripChangeApplicationListParams,
    GetActResultReportListParams,
    GetActResultReportDetailParams,
    DownExcelActResultReportListParams,
    GetMandatoryPerformanceListParams,
    GetMandatoryPerformanceDetailParams,
    DownExcelMandatoryPerformanceListParams,
    UpdateMandatoryPerformanceListParams,
    GetActStopListParams,
    GetActStopDetailParams,
    DownExcelActStopListParams,
    UpdateActStopListParams,
} from '../api/expertActivities';

/**
 * ISE CMS 표준화 전문가 활동 React Query Hooks
 */

// ============================================================================
// 출장 변경 신청 관리
// ============================================================================

/**
 * 출장 변경 신청 목록 조회 Query
 */
export const useGetTripChangeApplicationList = (params?: GetTripChangeApplicationListParams) => {
    const api = useIseExpertActivitiesApi();

    return useQuery({
        queryKey: ['tripChangeApplicationList', params],
        queryFn: () => api.getTripChangeApplicationList(params),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 출장 변경 신청 목록 수정 Mutation
 */
export const useUpdateTripChangeApplicationList = () => {
    const api = useIseExpertActivitiesApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateTripChangeApplicationListParams) => api.updateTripChangeApplicationList(params),
        onSuccess: () => {
            // 목록 조회 쿼리 무효화하여 재조회
            queryClient.invalidateQueries({ queryKey: ['tripChangeApplicationList'] });
        },
    });
};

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

// ============================================================================
// 활동 결과 보고
// ============================================================================

/**
 * 활동 결과 보고 목록 조회 Query
 */
export const useGetActResultReportList = (params?: GetActResultReportListParams) => {
    const api = useIseExpertActivitiesApi();

    return useQuery({
        queryKey: ['actResultReportList', params],
        queryFn: () => api.getActResultReportList(params),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 활동 결과 보고 상세 조회 Query
 */
export const useGetActResultReportDetail = (params: GetActResultReportDetailParams) => {
    const api = useIseExpertActivitiesApi();

    return useQuery({
        queryKey: ['actResultReportDetail', params.stndMetgEntReltRptSeq],
        queryFn: () => api.getActResultReportDetail(params),
        enabled: !!params.stndMetgEntReltRptSeq,
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 활동 결과 보고 엑셀 다운로드 Mutation
 */
export const useDownExcelActResultReportList = () => {
    const api = useIseExpertActivitiesApi();

    return useMutation({
        mutationFn: (params?: DownExcelActResultReportListParams) => api.downExcelActResultReportList(params),
        onSuccess: (blob) => {
            // Blob을 다운로드
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            
            // 파일명 생성
            const timestamp = new Date().toISOString().split('T')[0];
            link.download = `활동_결과_보고서_목록_${timestamp}.xlsx`;
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        },
    });
};

// ============================================================================
// 수임 실적
// ============================================================================

/**
 * 수임 실적 목록 조회 Query
 */
export const useGetMandatoryPerformanceList = (params?: GetMandatoryPerformanceListParams) => {
    const api = useIseExpertActivitiesApi();

    return useQuery({
        queryKey: ['mandatoryPerformanceList', params],
        queryFn: () => api.getMandatoryPerformanceList(params),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 수임 실적 상세 조회 Query
 */
export const useGetMandatoryPerformanceDetail = (params: GetMandatoryPerformanceDetailParams) => {
    const api = useIseExpertActivitiesApi();

    return useQuery({
        queryKey: ['mandatoryPerformanceDetail', params.seq],
        queryFn: () => api.getMandatoryPerformanceDetail(params),
        enabled: !!params.seq,
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 수임 실적 목록 엑셀 다운로드 Mutation
 */
export const useDownExcelMandatoryPerformanceList = () => {
    const api = useIseExpertActivitiesApi();

    return useMutation({
        mutationFn: (params?: DownExcelMandatoryPerformanceListParams) => api.downExcelMandatoryPerformanceList(params),
        onSuccess: (blob) => {
            // Blob을 다운로드
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            
            // 파일명 생성
            const timestamp = new Date().toISOString().split('T')[0];
            link.download = `수임_실적_목록_${timestamp}.xlsx`;
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        },
    });
};

/**
 * 수임 실적 목록 수정 Mutation
 */
export const useUpdateMandatoryPerformanceList = () => {
    const api = useIseExpertActivitiesApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateMandatoryPerformanceListParams) => api.updateMandatoryPerformanceList(params),
        onSuccess: () => {
            // 목록 조회 쿼리 무효화하여 재조회
            queryClient.invalidateQueries({ queryKey: ['mandatoryPerformanceList'] });
        },
    });
};

// ============================================================================
// 활동 중지
// ============================================================================

/**
 * 활동 중지 목록 조회 Query
 */
export const useGetActStopList = (params?: GetActStopListParams) => {
    const api = useIseExpertActivitiesApi();

    return useQuery({
        queryKey: ['actStopList', params],
        queryFn: () => api.getActStopList(params),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 활동 중지 상세 조회 Query
 */
export const useGetActStopDetail = (params: GetActStopDetailParams) => {
    const api = useIseExpertActivitiesApi();

    return useQuery({
        queryKey: ['actStopDetail', params.expDropReqSeq],
        queryFn: () => api.getActStopDetail(params),
        enabled: !!params.expDropReqSeq,
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 활동 중지 목록 엑셀 다운로드 Mutation
 */
export const useDownExcelActStopList = () => {
    const api = useIseExpertActivitiesApi();

    return useMutation({
        mutationFn: (params?: DownExcelActStopListParams) => api.downExcelActStopList(params),
        onSuccess: (blob) => {
            // Blob을 다운로드
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            
            // 파일명 생성
            const timestamp = new Date().toISOString().split('T')[0];
            link.download = `활동_중지_목록_${timestamp}.xlsx`;
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        },
    });
};

/**
 * 활동 중지 목록 수정 Mutation
 */
export const useUpdateActStopList = () => {
    const api = useIseExpertActivitiesApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateActStopListParams) => api.updateActStopList(params),
        onSuccess: () => {
            // 목록 조회 쿼리 무효화하여 재조회
            queryClient.invalidateQueries({ queryKey: ['actStopList'] });
        },
    });
};
