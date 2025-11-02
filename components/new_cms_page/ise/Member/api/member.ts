'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 회원관리 API
 * 
 * 관리자 목록 조회, 전문가 목록/상세/이력 조회, 전문가 목록 수정 및 엑셀 다운로드
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

/**
 * 관리자 목록 조회 파라미터
 */
export interface GetAdminListParams {
    searchKeyword?: string;
    searchValue?: string;
    page?: number;
    size?: number;
}

/**
 * 관리자 정보
 */
export interface AdminInfo {
    adminId: string;
    adminName: string;
    adminEmail: string;
    adminPhone?: string;
    adminDept?: string;
    adminPosition?: string;
    useYn: 'Y' | 'N';
    regDate: string;
    modDate?: string;
}

/**
 * 관리자 목록 조회 응답
 */
export interface GetAdminListResponse {
    status: number;
    result: {
        admins: AdminInfo[];
        totalCount: number;
        totalPages: number;
        currentPage: number;
    };
}

/**
 * 전문가 목록 조회 파라미터
 */
export interface GetCMSExpertListParams {
    searchKeyword?: string;
    searchValue?: string;
    expertStatus?: string;
    page?: number;
    size?: number;
}

/**
 * 전문가 정보
 */
export interface CMSExpertInfo {
    expertId: string;
    expertName: string;
    expertEmail: string;
    expertPhone?: string;
    expertOrg?: string;
    expertPosition?: string;
    expertField?: string;
    expertStatus?: string;
    regDate: string;
    modDate?: string;
}

/**
 * 전문가 목록 조회 응답
 */
export interface GetCMSExpertListResponse {
    status: number;
    result: {
        experts: CMSExpertInfo[];
        totalCount: number;
        totalPages: number;
        currentPage: number;
    };
}

/**
 * 전문가 상세 조회 파라미터
 */
export interface GetCMSExpertDetailParams {
    expertId: string;
}

/**
 * 전문가 상세 정보
 */
export interface CMSExpertDetail {
    expertId: string;
    expertName: string;
    expertEmail: string;
    expertPhone?: string;
    expertMobile?: string;
    expertOrg?: string;
    expertDept?: string;
    expertPosition?: string;
    expertField?: string;
    expertStatus?: string;
    expertAddr?: string;
    expertAddrDetail?: string;
    expertZipCode?: string;
    regDate: string;
    modDate?: string;
}

/**
 * 전문가 상세 조회 응답
 */
export interface GetCMSExpertDetailResponse {
    status: number;
    result: {
        expert: CMSExpertDetail;
    };
}

/**
 * 전문가 이력 목록 조회 파라미터
 */
export interface GetCMSExpertHistoryListParams {
    expertId: string;
    page?: number;
    size?: number;
}

/**
 * 전문가 이력 정보
 */
export interface CMSExpertHistory {
    historyId: string;
    expertId: string;
    historyType: string;
    historyContent: string;
    historyDate: string;
    regDate: string;
}

/**
 * 전문가 이력 목록 조회 응답
 */
export interface GetCMSExpertHistoryListResponse {
    status: number;
    result: {
        histories: CMSExpertHistory[];
        totalCount: number;
        totalPages: number;
        currentPage: number;
    };
}

/**
 * 전문가 목록 수정 파라미터
 */
export interface UpdateCMSExpertListParams {
    expertId: string;
    expertName?: string;
    expertEmail?: string;
    expertPhone?: string;
    expertMobile?: string;
    expertOrg?: string;
    expertDept?: string;
    expertPosition?: string;
    expertField?: string;
    expertStatus?: string;
    expertAddr?: string;
    expertAddrDetail?: string;
    expertZipCode?: string;
}

/**
 * 전문가 목록 수정 응답
 */
export interface UpdateCMSExpertListResponse {
    status: number;
    result: {
        resultMsg: string;
        expertId: string;
    };
}

/**
 * 전문가 목록 엑셀 다운로드 파라미터
 */
export interface DownExcelCMSExpertListParams {
    searchKeyword?: string;
    searchValue?: string;
    expertStatus?: string;
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 회원관리 API Hook
 */
export const useIseMemberApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/memberManage';

    /**
     * 관리자 목록 조회
     * GET /api/v1/ISE/cms/memberManage/GetAdminList
     */
    const getAdminList = async (params?: GetAdminListParams): Promise<GetAdminListResponse['result']> => {
        const endpoint = `${BASE_URL}/GetAdminList`;

        console.log('👨‍💼 [getAdminList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetAdminListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getAdminList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 전문가 목록 조회
     * GET /api/v1/ISE/cms/memberManage/GetCMSExpertList
     */
    const getCMSExpertList = async (params?: GetCMSExpertListParams): Promise<GetCMSExpertListResponse['result']> => {
        const endpoint = `${BASE_URL}/GetCMSExpertList`;

        console.log('👥 [getCMSExpertList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetCMSExpertListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getCMSExpertList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 전문가 상세 조회
     * GET /api/v1/ISE/cms/memberManage/GetCMSExpertDetail
     */
    const getCMSExpertDetail = async (params: GetCMSExpertDetailParams): Promise<CMSExpertDetail> => {
        const endpoint = `${BASE_URL}/GetCMSExpertDetail`;

        console.log('🔍 [getCMSExpertDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetCMSExpertDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getCMSExpertDetail] 응답 받음:', response.data);

        return response.data.result.expert;
    };

    /**
     * 전문가 이력 목록 조회
     * GET /api/v1/ISE/cms/memberManage/GetCMSExpertHistoryList
     */
    const getCMSExpertHistoryList = async (params: GetCMSExpertHistoryListParams): Promise<GetCMSExpertHistoryListResponse['result']> => {
        const endpoint = `${BASE_URL}/GetCMSExpertHistoryList`;

        console.log('📋 [getCMSExpertHistoryList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetCMSExpertHistoryListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getCMSExpertHistoryList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 전문가 목록 수정
     * PUT /api/v1/ISE/cms/memberManage/UpdateCMSExpertList
     */
    const updateCMSExpertList = async (params: UpdateCMSExpertListParams): Promise<UpdateCMSExpertListResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdateCMSExpertList`;

        console.log('✏️ [updateCMSExpertList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<UpdateCMSExpertListResponse>(endpoint, params);

        console.log('✅ [updateCMSExpertList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 전문가 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/memberManage/DownExcelCMSExpertList
     */
    const downExcelCMSExpertList = async (params?: DownExcelCMSExpertListParams): Promise<Blob> => {
        const endpoint = `${BASE_URL}/DownExcelCMSExpertList`;

        console.log('📥 [downExcelCMSExpertList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, {
            params,
            responseType: 'blob',
        });

        console.log('✅ [downExcelCMSExpertList] 응답 받음');

        return response.data;
    };

    return {
        getAdminList,
        getCMSExpertList,
        getCMSExpertDetail,
        getCMSExpertHistoryList,
        updateCMSExpertList,
        downExcelCMSExpertList,
    };
};



