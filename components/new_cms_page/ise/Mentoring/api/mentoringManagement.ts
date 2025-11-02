'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 멘토링 관리 -> 계획 관리 API
 * 
 * 계획 목록 조회/상세/수정 및 엑셀 다운로드
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

/**
 * 계획 목록 조회 파라미터
 */
export interface GetPlanListParams {
    searchKeyword?: string;
    searchValue?: string;
    planStatus?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    size?: number;
}

/**
 * 계획 정보
 */
export interface PlanInfo {
    planId: string;
    planTitle: string;
    planType?: string;
    planStatus?: string;
    planStartDate?: string;
    planEndDate?: string;
    mentorName?: string;
    menteeName?: string;
    regDate: string;
    modDate?: string;
}

/**
 * 계획 목록 조회 응답
 */
export interface GetPlanListResponse {
    status: number;
    result: {
        plans: PlanInfo[];
        totalCount: number;
        totalPages: number;
        currentPage: number;
    };
}

/**
 * 계획 상세 조회 파라미터
 */
export interface GetPlanDetailParams {
    planId: string;
}

/**
 * 계획 상세 정보
 */
export interface PlanDetail {
    planId: string;
    planTitle: string;
    planContent?: string;
    planType?: string;
    planStatus?: string;
    planStartDate?: string;
    planEndDate?: string;
    mentorId?: string;
    mentorName?: string;
    mentorEmail?: string;
    menteeId?: string;
    menteeName?: string;
    menteeEmail?: string;
    regDate: string;
    modDate?: string;
}

/**
 * 계획 상세 조회 응답
 */
export interface GetPlanDetailResponse {
    status: number;
    result: {
        plan: PlanDetail;
    };
}

/**
 * 계획 목록 수정 파라미터
 */
export interface UpdatePlanListParams {
    planId: string;
    planTitle?: string;
    planContent?: string;
    planType?: string;
    planStatus?: string;
    planStartDate?: string;
    planEndDate?: string;
    mentorId?: string;
    menteeId?: string;
}

/**
 * 계획 목록 수정 응답
 */
export interface UpdatePlanListResponse {
    status: number;
    result: {
        resultMsg: string;
        planId: string;
    };
}

/**
 * 계획 목록 엑셀 다운로드 파라미터
 */
export interface DownExcelPlanListParams {
    searchKeyword?: string;
    searchValue?: string;
    planStatus?: string;
    startDate?: string;
    endDate?: string;
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 멘토링 관리 -> 계획 관리 API Hook
 */
export const useIseMentoringManagementApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/mentoringMng/planMng';

    /**
     * 계획 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/planMng/GetPlanList
     */
    const getPlanList = async (params?: GetPlanListParams): Promise<GetPlanListResponse['result']> => {
        const endpoint = `${BASE_URL}/GetPlanList`;

        console.log('📋 [getPlanList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetPlanListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getPlanList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 계획 상세 조회
     * GET /api/v1/ISE/cms/mentoringMng/planMng/GetPlanDetail
     */
    const getPlanDetail = async (params: GetPlanDetailParams): Promise<PlanDetail> => {
        const endpoint = `${BASE_URL}/GetPlanDetail`;

        console.log('🔍 [getPlanDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetPlanDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getPlanDetail] 응답 받음:', response.data);

        return response.data.result.plan;
    };

    /**
     * 계획 목록 수정
     * PUT /api/v1/ISE/cms/mentoringMng/planMng/UpdatePlanList
     */
    const updatePlanList = async (params: UpdatePlanListParams): Promise<UpdatePlanListResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdatePlanList`;

        console.log('✏️ [updatePlanList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<UpdatePlanListResponse>(endpoint, params);

        console.log('✅ [updatePlanList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 계획 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/mentoringMng/planMng/DownExcelPlanList
     */
    const downExcelPlanList = async (params?: DownExcelPlanListParams): Promise<Blob> => {
        const endpoint = `${BASE_URL}/DownExcelPlanList`;

        console.log('📥 [downExcelPlanList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, {
            params,
            responseType: 'blob',
        });

        console.log('✅ [downExcelPlanList] 응답 받음');

        return response.data;
    };

    return {
        getPlanList,
        getPlanDetail,
        updatePlanList,
        downExcelPlanList,
    };
};


