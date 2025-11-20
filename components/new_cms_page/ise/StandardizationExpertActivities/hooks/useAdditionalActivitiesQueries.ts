'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useIseAdditionalActivitiesApi } from '../api/additionalActivities';
import type {
    GetAnnualActivityPlanListParams,
    GetAnnualActivityPlanDetailParams,
    GetDemandSurveyScheduleMngListParams,
    GetDemandSurveyScheduleMngDetailParams,
    InsertDemandSurveyScheduleMngParams,
    UpdateDemandSurveyScheduleMngParams,
    DeleteDemandSurveyScheduleMngListParams,
    DownExcelDemandSurveyScheduleMngListParams,
    GetDemandSurveyActMngListParams,
    GetDemandSurveyActMngDetailParams,
    UpdateDemandSurveyActMngListParams,
    DownExcelDemandSurveyActMngListParams,
    GetTripExpensesApplicationListParams,
    GetTripExpensesApplicationDetailParams,
    UpdateTripExpensesApplicationListParams,
    DownExcelTripExpensesApplicationListParams,
    GetActResultReportListParams,
    GetActResultReportDetailParams,
    DownExcelActResultReportListParams,
    GetTripChangeApplicationListParams,
    GetTripChangeApplicationDetailParams,
    UpdateTripChangeApplicationListParams,
} from '../api/additionalActivities';

/**
 * ISE CMS 표준화 전문가 추가 활동 React Query Hooks
 */

// ============================================================================
// 연간 활동 계획서
// ============================================================================

/**
 * 연간 활동 계획서 목록 조회 Query
 */
export const useGetAnnualActivityPlanList = (params?: GetAnnualActivityPlanListParams) => {
    const api = useIseAdditionalActivitiesApi();

    return useQuery({
        queryKey: ['annualActivityPlanList', params],
        queryFn: () => api.getAnnualActivityPlanList(params),
        staleTime: 5 * 60 * 1000, // 5분
        retry: (failureCount, error: any) => {
            if (error?.response?.status === 401) {
                return false;
            }
            return failureCount < 3;
        },
    });
};

/**
 * 연간 활동 계획서 상세 조회 Query
 */
export const useGetAnnualActivityPlanDetail = (params: GetAnnualActivityPlanDetailParams) => {
    const api = useIseAdditionalActivitiesApi();

    return useQuery({
        queryKey: ['annualActivityPlanDetail', params.yyActPlanSeq],
        queryFn: () => api.getAnnualActivityPlanDetail(params),
        enabled: !!params.yyActPlanSeq,
        staleTime: 5 * 60 * 1000, // 5분
        retry: (failureCount, error: any) => {
            if (error?.response?.status === 401) {
                return false;
            }
            return failureCount < 3;
        },
    });
};

// ============================================================================
// 분기별 수요조사 일정 관리
// ============================================================================

/**
 * 분기별 수요조사 일정 목록 조회 Query
 */
export const useGetDemandSurveyScheduleMngList = (params?: GetDemandSurveyScheduleMngListParams) => {
    const api = useIseAdditionalActivitiesApi();

    return useQuery({
        queryKey: ['demandSurveyScheduleMngList', params],
        queryFn: () => api.getDemandSurveyScheduleMngList(params),
        staleTime: 5 * 60 * 1000, // 5분
        retry: (failureCount, error: any) => {
            if (error?.response?.status === 401) {
                return false;
            }
            return failureCount < 3;
        },
    });
};

/**
 * 분기별 수요조사 일정 상세 조회 Query
 */
export const useGetDemandSurveyScheduleMngDetail = (params: GetDemandSurveyScheduleMngDetailParams) => {
    const api = useIseAdditionalActivitiesApi();

    return useQuery({
        queryKey: ['demandSurveyScheduleMngDetail', params.dmdReshSsnSeq],
        queryFn: () => api.getDemandSurveyScheduleMngDetail(params),
        enabled: !!params.dmdReshSsnSeq,
        staleTime: 5 * 60 * 1000, // 5분
        retry: (failureCount, error: any) => {
            if (error?.response?.status === 401) {
                return false;
            }
            return failureCount < 3;
        },
    });
};

/**
 * 분기별 수요조사 일정 삽입 Mutation
 */
export const useInsertDemandSurveyScheduleMng = () => {
    const api = useIseAdditionalActivitiesApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertDemandSurveyScheduleMngParams) => api.insertDemandSurveyScheduleMng(params),
        onSuccess: () => {
            // 목록 조회 쿼리 무효화하여 재조회
            queryClient.invalidateQueries({ queryKey: ['demandSurveyScheduleMngList'] });
        },
    });
};

/**
 * 분기별 수요조사 일정 수정 Mutation
 */
export const useUpdateDemandSurveyScheduleMng = () => {
    const api = useIseAdditionalActivitiesApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateDemandSurveyScheduleMngParams) => api.updateDemandSurveyScheduleMng(params),
        onSuccess: async (_, variables) => {
            // 해당 항목의 상세 조회와 목록 조회 쿼리 무효화 및 재조회
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ['demandSurveyScheduleMngDetail', variables.dmdReshSsnSeq] }),
                queryClient.invalidateQueries({ queryKey: ['demandSurveyScheduleMngList'] }),
            ]);
            // 명시적으로 refetch하여 최신 데이터 가져오기
            await queryClient.refetchQueries({ queryKey: ['demandSurveyScheduleMngDetail', variables.dmdReshSsnSeq] });
            await queryClient.refetchQueries({ queryKey: ['demandSurveyScheduleMngList'] });
        },
    });
};

/**
 * 분기별 수요조사 일정 목록 삭제 Mutation
 */
export const useDeleteDemandSurveyScheduleMngList = () => {
    const api = useIseAdditionalActivitiesApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: DeleteDemandSurveyScheduleMngListParams) => api.deleteDemandSurveyScheduleMngList(params),
        onSuccess: () => {
            // 목록 조회 쿼리 무효화하여 재조회 (invalidateQueries만으로 충분)
            queryClient.invalidateQueries({ queryKey: ['demandSurveyScheduleMngList'] });
        },
    });
};

/**
 * 분기별 수요조사 일정 목록 엑셀 다운로드
 */
export const useDownExcelDemandSurveyScheduleMngList = () => {
    const api = useIseAdditionalActivitiesApi();

    return useMutation({
        mutationFn: (params?: DownExcelDemandSurveyScheduleMngListParams) => api.downExcelDemandSurveyScheduleMngList(params),
    });
};

// ============================================================================
// 출장신청 수요조사 활동
// ============================================================================

/**
 * 출장신청 수요조사 활동 목록 조회 Query
 */
export const useGetDemandSurveyActMngList = (params?: GetDemandSurveyActMngListParams) => {
    const api = useIseAdditionalActivitiesApi();

    return useQuery({
        queryKey: ['demandSurveyActMngList', params],
        queryFn: () => api.getDemandSurveyActMngList(params),
        staleTime: 5 * 60 * 1000, // 5분
        retry: (failureCount, error: any) => {
            if (error?.response?.status === 401) {
                return false;
            }
            return failureCount < 3;
        },
    });
};

/**
 * 출장신청 수요조사 활동 상세 조회 Query
 */
export const useGetDemandSurveyActMngDetail = (params: GetDemandSurveyActMngDetailParams) => {
    const api = useIseAdditionalActivitiesApi();

    return useQuery({
        queryKey: ['demandSurveyActMngDetail', params.dmdReshSsnSeq, params.expSeq, params.interStndMetgActPlanSeq],
        queryFn: () => api.getDemandSurveyActMngDetail(params),
        enabled: !!params.dmdReshSsnSeq && !!params.expSeq && !!params.interStndMetgActPlanSeq,
        staleTime: 5 * 60 * 1000, // 5분
        retry: (failureCount, error: any) => {
            if (error?.response?.status === 401) {
                return false;
            }
            return failureCount < 3;
        },
    });
};

/**
 * 출장신청 수요조사 활동 목록 수정 Mutation
 */
export const useUpdateDemandSurveyActMngList = () => {
    const api = useIseAdditionalActivitiesApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateDemandSurveyActMngListParams) => api.updateDemandSurveyActMngList(params),
        onSuccess: () => {
            // 목록 조회 쿼리 무효화하여 재조회
            queryClient.invalidateQueries({ queryKey: ['demandSurveyActMngList'] });
        },
    });
};

/**
 * 출장신청 수요조사 활동 목록 엑셀 다운로드
 */
export const useDownExcelDemandSurveyActMngList = () => {
    const api = useIseAdditionalActivitiesApi();

    return useMutation({
        mutationFn: (params?: DownExcelDemandSurveyActMngListParams) => api.downExcelDemandSurveyActMngList(params),
    });
};

// ============================================================================
// 참가경비 신청 (출장 경비 신청)
// ============================================================================

/**
 * 참가경비 신청 목록 조회 Query
 */
export const useGetTripExpensesApplicationList = (params?: GetTripExpensesApplicationListParams) => {
    const api = useIseAdditionalActivitiesApi();

    return useQuery({
        queryKey: ['tripExpensesApplicationList', params],
        queryFn: () => api.getTripExpensesApplicationList(params),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 참가경비 신청 상세 조회 Query
 */
export const useGetTripExpensesApplicationDetail = (params: GetTripExpensesApplicationDetailParams) => {
    const api = useIseAdditionalActivitiesApi();

    return useQuery({
        queryKey: ['tripExpensesApplicationDetail', params.stndMetgEntEpnReqSeq],
        queryFn: () => api.getTripExpensesApplicationDetail(params),
        enabled: !!params.stndMetgEntEpnReqSeq,
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 참가경비 신청 목록 수정 Mutation
 */
export const useUpdateTripExpensesApplicationList = () => {
    const api = useIseAdditionalActivitiesApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateTripExpensesApplicationListParams) => api.updateTripExpensesApplicationList(params),
        onSuccess: () => {
            // 목록 조회 쿼리 무효화하여 재조회
            queryClient.invalidateQueries({ queryKey: ['tripExpensesApplicationList'] });
        },
    });
};

/**
 * 참가경비 신청 목록 엑셀 다운로드
 */
export const useDownExcelTripExpensesApplicationList = () => {
    const api = useIseAdditionalActivitiesApi();

    return useMutation({
        mutationFn: (params?: DownExcelTripExpensesApplicationListParams) => api.downExcelTripExpensesApplicationList(params),
    });
};

// ============================================================================
// 활동 결과 보고
// ============================================================================

/**
 * 활동 결과 보고 목록 조회 Query
 */
export const useGetActResultReportList = (params?: GetActResultReportListParams) => {
    const api = useIseAdditionalActivitiesApi();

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
    const api = useIseAdditionalActivitiesApi();

    return useQuery({
        queryKey: ['actResultReportDetail', params.stndMetgEntReltRptSeq],
        queryFn: () => api.getActResultReportDetail(params),
        enabled: !!params.stndMetgEntReltRptSeq,
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 활동 결과 보고 목록 엑셀 다운로드
 */
export const useDownExcelActResultReportList = () => {
    const api = useIseAdditionalActivitiesApi();

    return useMutation({
        mutationFn: (params?: DownExcelActResultReportListParams) => api.downExcelActResultReportList(params),
    });
};

// ============================================================================
// 출장 변경 신청
// ============================================================================

/**
 * 출장 변경 신청 목록 조회 Query
 */
export const useGetTripChangeApplicationList = (params?: GetTripChangeApplicationListParams) => {
    const api = useIseAdditionalActivitiesApi();

    return useQuery({
        queryKey: ['tripChangeApplicationList', params],
        queryFn: () => api.getTripChangeApplicationList(params),
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 출장 변경 신청 상세 조회 Query
 */
export const useGetTripChangeApplicationDetail = (params: GetTripChangeApplicationDetailParams) => {
    const api = useIseAdditionalActivitiesApi();

    return useQuery({
        queryKey: ['tripChangeApplicationDetail', params.seq],
        queryFn: () => api.getTripChangeApplicationDetail(params),
        enabled: !!params.seq,
        staleTime: 5 * 60 * 1000, // 5분
    });
};

/**
 * 출장 변경 신청 목록 수정 Mutation
 */
export const useUpdateTripChangeApplicationList = () => {
    const api = useIseAdditionalActivitiesApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateTripChangeApplicationListParams) => api.updateTripChangeApplicationList(params),
        onSuccess: () => {
            // 목록 조회 쿼리 무효화하여 재조회
            queryClient.invalidateQueries({ queryKey: ['tripChangeApplicationList'] });
        },
    });
};

