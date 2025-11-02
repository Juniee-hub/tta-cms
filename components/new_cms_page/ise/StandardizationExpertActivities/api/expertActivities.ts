'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 표준화 전문가 활동 API
 * 
 * 전문가 소속기간 관리 및 연간 접수기간 설정
 */

// ============================================================================
// Types & Interfaces - 전문가 소속기간 관리
// ============================================================================

/**
 * 전문가소속기관 목록 조회 파라미터
 */
export interface GetExpertsOrganMngListParams {
    searchKeyword?: string;
    searchValue?: string;
    page?: number;
    size?: number;
}

/**
 * 전문가소속기관 정보
 */
export interface ExpertsOrganMngInfo {
    organMngId: string;
    expertId: string;
    expertName?: string;
    organizationId?: string;
    organizationName?: string;
    startDate?: string;
    endDate?: string;
    status?: string;
    regDate: string;
    modDate?: string;
}

/**
 * 전문가소속기관 목록 조회 응답
 */
export interface GetExpertsOrganMngListResponse {
    status: number;
    result: {
        organizations: ExpertsOrganMngInfo[];
        totalCount: number;
        totalPages: number;
        currentPage: number;
    };
}

/**
 * 전문가소속기관 상세 조회 파라미터
 */
export interface GetExpertsOrganMngDetailParams {
    organMngId: string;
}

/**
 * 전문가소속기관 상세 정보
 */
export interface ExpertsOrganMngDetail {
    organMngId: string;
    expertId: string;
    expertName?: string;
    expertEmail?: string;
    organizationId?: string;
    organizationName?: string;
    startDate?: string;
    endDate?: string;
    status?: string;
    memo?: string;
    regDate: string;
    modDate?: string;
}

/**
 * 전문가소속기관 상세 조회 응답
 */
export interface GetExpertsOrganMngDetailResponse {
    status: number;
    result: {
        organization: ExpertsOrganMngDetail;
    };
}

/**
 * 전문가소속기관 목록 수정 파라미터
 */
export interface UpdateExpertsOrganMngListParams {
    organMngId: string;
    expertId?: string;
    organizationId?: string;
    startDate?: string;
    endDate?: string;
    status?: string;
    memo?: string;
}

/**
 * 전문가소속기관 목록 수정 응답
 */
export interface UpdateExpertsOrganMngListResponse {
    status: number;
    result: {
        resultMsg: string;
        organMngId: string;
    };
}

// ============================================================================
// Types & Interfaces - 연간 접수기간 설정
// ============================================================================

/**
 * 연간접수기간 조회 응답
 */
export interface AnnualApplicationPeriod {
    periodId: string;
    year: string;
    periodType: string;
    periodName?: string;
    startDate: string;
    endDate: string;
    status?: string;
    regDate: string;
    modDate?: string;
}

/**
 * 연간접수기간 조회 응답
 */
export interface GetAnnualApplicationPeriodResponse {
    status: number;
    result: {
        periods: AnnualApplicationPeriod[];
    };
}

/**
 * 연간접수기간 삽입/수정 파라미터
 */
export interface InsertAnnualApplicationPeriodParams {
    periodId?: string;
    year: string;
    periodType: string;
    periodName?: string;
    startDate: string;
    endDate: string;
    status?: string;
}

/**
 * 연간접수기간 삽입/수정 응답
 */
export interface InsertAnnualApplicationPeriodResponse {
    status: number;
    result: {
        resultMsg: string;
        periodId: string;
    };
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 표준화 전문가 활동 API Hook
 */
export const useIseExpertActivitiesApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/standardExpertAct';

    // ========================================================================
    // 전문가 소속기간 관리
    // ========================================================================

    /**
     * 전문가소속기관 목록 조회
     * GET /api/v1/ISE/cms/standardExpertAct/expertsOrganMng/GetExpertsOrganMngList
     */
    const getExpertsOrganMngList = async (params?: GetExpertsOrganMngListParams): Promise<GetExpertsOrganMngListResponse['result']> => {
        const endpoint = `${BASE_URL}/expertsOrganMng/GetExpertsOrganMngList`;

        console.log('🏢 [getExpertsOrganMngList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetExpertsOrganMngListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getExpertsOrganMngList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 전문가소속기관 상세 조회
     * GET /api/v1/ISE/cms/standardExpertAct/expertsOrganMng/GetExpertsOrganMngDetail
     */
    const getExpertsOrganMngDetail = async (params: GetExpertsOrganMngDetailParams): Promise<ExpertsOrganMngDetail> => {
        const endpoint = `${BASE_URL}/expertsOrganMng/GetExpertsOrganMngDetail`;

        console.log('🔍 [getExpertsOrganMngDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetExpertsOrganMngDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getExpertsOrganMngDetail] 응답 받음:', response.data);

        return response.data.result.organization;
    };

    /**
     * 전문가소속기관 목록 수정
     * PUT /api/v1/ISE/cms/standardExpertAct/expertsOrganMng/UpdateExpertsOrganMngList
     */
    const updateExpertsOrganMngList = async (params: UpdateExpertsOrganMngListParams): Promise<UpdateExpertsOrganMngListResponse['result']> => {
        const endpoint = `${BASE_URL}/expertsOrganMng/UpdateExpertsOrganMngList`;

        console.log('✏️ [updateExpertsOrganMngList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<UpdateExpertsOrganMngListResponse>(endpoint, params);

        console.log('✅ [updateExpertsOrganMngList] 응답 받음:', response.data);

        return response.data.result;
    };

    // ========================================================================
    // 연간 접수기간 설정
    // ========================================================================

    /**
     * 연간접수기간 조회
     * GET /api/v1/ISE/cms/standardExpertAct/annualApplicationPeriod/GetAnnualApplicationPeriod
     */
    const getAnnualApplicationPeriod = async (): Promise<AnnualApplicationPeriod[]> => {
        const endpoint = `${BASE_URL}/annualApplicationPeriod/GetAnnualApplicationPeriod`;

        console.log('📅 [getAnnualApplicationPeriod] 요청 시작:', { endpoint });

        const response = await axios.get<GetAnnualApplicationPeriodResponse>(endpoint);

        console.log('✅ [getAnnualApplicationPeriod] 응답 받음:', response.data);

        return response.data.result.periods;
    };

    /**
     * 연간접수기간 삽입/수정
     * POST /api/v1/ISE/cms/standardExpertAct/annualApplicationPeriod/InsertAnnualApplicationPeriod
     */
    const insertAnnualApplicationPeriod = async (params: InsertAnnualApplicationPeriodParams): Promise<InsertAnnualApplicationPeriodResponse['result']> => {
        const endpoint = `${BASE_URL}/annualApplicationPeriod/InsertAnnualApplicationPeriod`;

        console.log('➕ [insertAnnualApplicationPeriod] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.post<InsertAnnualApplicationPeriodResponse>(endpoint, params);

        console.log('✅ [insertAnnualApplicationPeriod] 응답 받음:', response.data);

        return response.data.result;
    };

    return {
        // 전문가 소속기간 관리
        getExpertsOrganMngList,
        getExpertsOrganMngDetail,
        updateExpertsOrganMngList,
        // 연간 접수기간 설정
        getAnnualApplicationPeriod,
        insertAnnualApplicationPeriod,
    };
};


