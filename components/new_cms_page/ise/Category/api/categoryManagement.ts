'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 카테고리 관리 -> 활동표준화기구 API
 * 
 * 활동표준화기구 목록 조회/상세/삽입/수정 및 엑셀 다운로드
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

/**
 * 활동표준화기구 목록 조회 파라미터
 */
export interface GetStandardOrgListParams {
    searchKeyword?: string;
    searchValue?: string;
    page?: number;
    size?: number;
}

/**
 * 활동표준화기구 정보
 */
export interface StandardOrgInfo {
    orgId: string;
    orgCode: string;
    orgNameKo: string;
    orgNameEn?: string;
    orgType?: string;
    useYn: 'Y' | 'N';
    displayOrder?: number;
    regDate: string;
    modDate?: string;
}

/**
 * 활동표준화기구 목록 조회 응답
 */
export interface GetStandardOrgListResponse {
    status: number;
    result: {
        organizations: StandardOrgInfo[];
        totalCount: number;
        totalPages: number;
        currentPage: number;
    };
}

/**
 * 활동표준화기구 상세 조회 파라미터
 */
export interface GetStandardOrgDetailParams {
    orgId: string;
}

/**
 * 활동표준화기구 상세 정보
 */
export interface StandardOrgDetail {
    orgId: string;
    orgCode: string;
    orgNameKo: string;
    orgNameEn?: string;
    orgType?: string;
    orgDesc?: string;
    orgUrl?: string;
    useYn: 'Y' | 'N';
    displayOrder?: number;
    regDate: string;
    modDate?: string;
}

/**
 * 활동표준화기구 상세 조회 응답
 */
export interface GetStandardOrgDetailResponse {
    status: number;
    result: {
        organization: StandardOrgDetail;
    };
}

/**
 * 활동표준화기구 삽입 파라미터
 */
export interface InsertStandardOrgListParams {
    orgCode: string;
    orgNameKo: string;
    orgNameEn?: string;
    orgType?: string;
    orgDesc?: string;
    orgUrl?: string;
    useYn?: 'Y' | 'N';
    displayOrder?: number;
}

/**
 * 활동표준화기구 삽입 응답
 */
export interface InsertStandardOrgListResponse {
    status: number;
    result: {
        resultMsg: string;
        orgId: string;
    };
}

/**
 * 활동표준화기구 수정 파라미터
 */
export interface UpdateStandardOrgParams {
    orgId: string;
    orgCode?: string;
    orgNameKo?: string;
    orgNameEn?: string;
    orgType?: string;
    orgDesc?: string;
    orgUrl?: string;
    useYn?: 'Y' | 'N';
    displayOrder?: number;
}

/**
 * 활동표준화기구 수정 응답
 */
export interface UpdateStandardOrgResponse {
    status: number;
    result: {
        resultMsg: string;
        orgId: string;
    };
}

/**
 * 활동표준화기구 목록 엑셀 다운로드 파라미터
 */
export interface DownExcelStandardOrgListParams {
    searchKeyword?: string;
    searchValue?: string;
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 카테고리 관리 -> 활동표준화기구 API Hook
 */
export const useIseCategoryManagementApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/categoryManage/standardOrg';

    /**
     * 활동표준화기구 목록 조회
     * GET /api/v1/ISE/cms/categoryManage/standardOrg/GetStandardOrgList
     */
    const getStandardOrgList = async (params?: GetStandardOrgListParams): Promise<GetStandardOrgListResponse['result']> => {
        const endpoint = `${BASE_URL}/GetStandardOrgList`;

        console.log('🏢 [getStandardOrgList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetStandardOrgListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getStandardOrgList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 활동표준화기구 상세 조회
     * GET /api/v1/ISE/cms/categoryManage/standardOrg/GetStandardOrgDetail
     */
    const getStandardOrgDetail = async (params: GetStandardOrgDetailParams): Promise<StandardOrgDetail> => {
        const endpoint = `${BASE_URL}/GetStandardOrgDetail`;

        console.log('🔍 [getStandardOrgDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetStandardOrgDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getStandardOrgDetail] 응답 받음:', response.data);

        return response.data.result.organization;
    };

    /**
     * 활동표준화기구 삽입
     * POST /api/v1/ISE/cms/categoryManage/standardOrg/InsertStandardOrgList
     */
    const insertStandardOrgList = async (params: InsertStandardOrgListParams): Promise<InsertStandardOrgListResponse['result']> => {
        const endpoint = `${BASE_URL}/InsertStandardOrgList`;

        console.log('➕ [insertStandardOrgList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.post<InsertStandardOrgListResponse>(endpoint, params);

        console.log('✅ [insertStandardOrgList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 활동표준화기구 수정
     * PUT /api/v1/ISE/cms/categoryManage/standardOrg/UpdateStandardOrg
     */
    const updateStandardOrg = async (params: UpdateStandardOrgParams): Promise<UpdateStandardOrgResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdateStandardOrg`;

        console.log('✏️ [updateStandardOrg] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<UpdateStandardOrgResponse>(endpoint, params);

        console.log('✅ [updateStandardOrg] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 활동표준화기구 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/categoryManage/standardOrg/DownExcelStandardOrgList
     */
    const downExcelStandardOrgList = async (params?: DownExcelStandardOrgListParams): Promise<Blob> => {
        const endpoint = `${BASE_URL}/DownExcelStandardOrgList`;

        console.log('📥 [downExcelStandardOrgList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, {
            params,
            responseType: 'blob',
        });

        console.log('✅ [downExcelStandardOrgList] 응답 받음');

        return response.data;
    };

    return {
        getStandardOrgList,
        getStandardOrgDetail,
        insertStandardOrgList,
        updateStandardOrg,
        downExcelStandardOrgList,
    };
};


