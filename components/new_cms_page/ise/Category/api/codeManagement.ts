'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 카테고리 관리 -> 코드 관리 API
 * 
 * 코드 그룹 및 코드 상세 관리
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

/**
 * 코드 그룹 정보
 */
export interface CodeGroup {
    groupId: string;
    groupCode: string;
    groupName: string;
    groupDesc?: string;
    useYn: 'Y' | 'N';
    displayOrder?: number;
    regDate: string;
    modDate?: string;
}

/**
 * 코드 정보
 */
export interface CodeDetail {
    codeId: string;
    groupId: string;
    codeValue: string;
    codeName: string;
    codeDesc?: string;
    useYn: 'Y' | 'N';
    displayOrder?: number;
    regDate: string;
    modDate?: string;
}

/**
 * 코드 그룹 목록 조회 응답
 */
export interface GetCodeGroupListResponse {
    status: number;
    result: {
        groups: CodeGroup[];
        totalCount: number;
    };
}

/**
 * 코드 목록 조회 응답
 */
export interface GetCodeListResponse {
    status: number;
    result: {
        codes: CodeDetail[];
        totalCount: number;
    };
}

/**
 * 코드 그룹 상세 조회 파라미터
 */
export interface GetCodeGroupDetailParams {
    groupId: string;
}

/**
 * 코드 상세 조회 파라미터
 */
export interface GetCodeDetailParams {
    codeId: string;
}

/**
 * 코드 그룹 삽입 파라미터
 */
export interface InsertCodeGroupParams {
    groupCode: string;
    groupName: string;
    groupDesc?: string;
    useYn?: 'Y' | 'N';
    displayOrder?: number;
}

/**
 * 코드 삽입 파라미터
 */
export interface InsertCodeParams {
    groupId: string;
    codeValue: string;
    codeName: string;
    codeDesc?: string;
    useYn?: 'Y' | 'N';
    displayOrder?: number;
}

/**
 * 코드 그룹 수정 파라미터
 */
export interface UpdateCodeGroupParams {
    groupId: string;
    groupCode?: string;
    groupName?: string;
    groupDesc?: string;
    useYn?: 'Y' | 'N';
    displayOrder?: number;
}

/**
 * 코드 수정 파라미터
 */
export interface UpdateCodeParams {
    codeId: string;
    codeValue?: string;
    codeName?: string;
    codeDesc?: string;
    useYn?: 'Y' | 'N';
    displayOrder?: number;
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 카테고리 관리 -> 코드 관리 API Hook
 */
export const useIseCodeManagementApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/categoryManage/codeManage';

    /**
     * 코드 그룹 목록 조회
     * GET /api/v1/ISE/cms/categoryManage/codeManage/GetCodeGruopList
     */
    const getCodeGroupList = async (): Promise<CodeGroup[]> => {
        const endpoint = `${BASE_URL}/GetCodeGruopList`;

        console.log('📋 [getCodeGroupList] 요청 시작:', { endpoint });

        const response = await axios.get<GetCodeGroupListResponse>(endpoint);

        console.log('✅ [getCodeGroupList] 응답 받음:', response.data);

        return response.data.result.groups;
    };

    /**
     * 코드 그룹 상세 조회
     * GET /api/v1/ISE/cms/categoryManage/codeManage/GetCodeGruopDetail
     */
    const getCodeGroupDetail = async (params: GetCodeGroupDetailParams): Promise<CodeGroup> => {
        const endpoint = `${BASE_URL}/GetCodeGruopDetail`;

        console.log('🔍 [getCodeGroupDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<{ status: number; result: { group: CodeGroup } }>(endpoint, {
            params,
        });

        console.log('✅ [getCodeGroupDetail] 응답 받음:', response.data);

        return response.data.result.group;
    };

    /**
     * 코드 목록 조회
     * GET /api/v1/ISE/cms/categoryManage/codeManage/GetCodeList
     */
    const getCodeList = async (groupId?: string): Promise<CodeDetail[]> => {
        const endpoint = `${BASE_URL}/GetCodeList`;

        console.log('📋 [getCodeList] 요청 시작:', {
            endpoint,
            groupId,
        });

        const response = await axios.get<GetCodeListResponse>(endpoint, {
            params: groupId ? { groupId } : undefined,
        });

        console.log('✅ [getCodeList] 응답 받음:', response.data);

        return response.data.result.codes;
    };

    /**
     * 코드 상세 조회
     * GET /api/v1/ISE/cms/categoryManage/codeManage/GetCodeDetail
     */
    const getCodeDetail = async (params: GetCodeDetailParams): Promise<CodeDetail> => {
        const endpoint = `${BASE_URL}/GetCodeDetail`;

        console.log('🔍 [getCodeDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<{ status: number; result: { code: CodeDetail } }>(endpoint, {
            params,
        });

        console.log('✅ [getCodeDetail] 응답 받음:', response.data);

        return response.data.result.code;
    };

    /**
     * 코드 그룹 삽입
     * POST /api/v1/ISE/cms/categoryManage/codeManage/InsertCodeGruop
     */
    const insertCodeGroup = async (params: InsertCodeGroupParams): Promise<{ resultMsg: string; groupId: string }> => {
        const endpoint = `${BASE_URL}/InsertCodeGruop`;

        console.log('➕ [insertCodeGroup] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.post<{ status: number; result: { resultMsg: string; groupId: string } }>(endpoint, params);

        console.log('✅ [insertCodeGroup] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 코드 삽입
     * POST /api/v1/ISE/cms/categoryManage/codeManage/InsertCode
     */
    const insertCode = async (params: InsertCodeParams): Promise<{ resultMsg: string; codeId: string }> => {
        const endpoint = `${BASE_URL}/InsertCode`;

        console.log('➕ [insertCode] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.post<{ status: number; result: { resultMsg: string; codeId: string } }>(endpoint, params);

        console.log('✅ [insertCode] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 코드 그룹 수정
     * PUT /api/v1/ISE/cms/categoryManage/codeManage/UpdateCodeGruop
     */
    const updateCodeGroup = async (params: UpdateCodeGroupParams): Promise<{ resultMsg: string; groupId: string }> => {
        const endpoint = `${BASE_URL}/UpdateCodeGruop`;

        console.log('✏️ [updateCodeGroup] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<{ status: number; result: { resultMsg: string; groupId: string } }>(endpoint, params);

        console.log('✅ [updateCodeGroup] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 코드 수정
     * PUT /api/v1/ISE/cms/categoryManage/codeManage/UpdateCode
     */
    const updateCode = async (params: UpdateCodeParams): Promise<{ resultMsg: string; codeId: string }> => {
        const endpoint = `${BASE_URL}/UpdateCode`;

        console.log('✏️ [updateCode] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<{ status: number; result: { resultMsg: string; codeId: string } }>(endpoint, params);

        console.log('✅ [updateCode] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 코드 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/categoryManage/codeManage/DownExcelCodeList
     */
    const downExcelCodeList = async (groupId?: string): Promise<Blob> => {
        const endpoint = `${BASE_URL}/DownExcelCodeList`;

        console.log('📥 [downExcelCodeList] 요청 시작:', {
            endpoint,
            groupId,
        });

        const response = await axios.get(endpoint, {
            params: groupId ? { groupId } : undefined,
            responseType: 'blob',
        });

        console.log('✅ [downExcelCodeList] 응답 받음');

        return response.data;
    };

    return {
        getCodeGroupList,
        getCodeGroupDetail,
        getCodeList,
        getCodeDetail,
        insertCodeGroup,
        insertCode,
        updateCodeGroup,
        updateCode,
        downExcelCodeList,
    };
};

