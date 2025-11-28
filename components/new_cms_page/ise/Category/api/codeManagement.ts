'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 카테고리 관리 -> 코드 관리 API
 * 
 * 코드 그룹 및 코드 상세 관리
 */

// ============================================================================
// Types & Interfaces - 코드 그룹
// ============================================================================

/**
 * 코드 그룹 정보
 */
export interface CodeGroup {
    codeGrpSeq: number;           // 코드그룹시퀀스
    codeGrpNm: string;            // 코드그룹명
    codeGrpInfo: string | null;   // 코드그룹설명
    useYn: 'Y' | 'N';             // 사용여부
    regDd: string | null;         // 등록일시
    regNm: string | null;         // 등록자명
}

/**
 * 페이지네이션 정보
 */
export interface Pageable {
    sort: {
        sorted: boolean;
        unsorted: boolean;
        empty: boolean;
    };
    pageNumber: number;
    pageSize: number;
    offset: number;
    paged: boolean;
    unpaged: boolean;
}

/**
 * 코드 그룹 목록 조회 응답
 */
export interface GetCodeGroupListResponse {
    status: number;
    result: {
        codeGruopList: {
            content: CodeGroup[];
            pageable: Pageable;
            totalElements: number;
            totalPages: number;
            last: boolean;
            sort: {
                sorted: boolean;
                unsorted: boolean;
                empty: boolean;
            };
            first: boolean;
            numberOfElements: number;
            size: number;
            number: number;
            empty: boolean;
        };
    };
}

/**
 * 코드 그룹 상세 조회 응답
 */
export interface GetCodeGroupDetailResponse {
    status: number;
    result: CodeGroup;
}

/**
 * 코드 그룹 목록 조회 파라미터
 */
export interface GetCodeGroupListParams {
    searchValue?: string;
    sort?: string;
    page?: number;
    size?: number;
}

/**
 * 코드 그룹 상세 조회 파라미터
 */
export interface GetCodeGroupDetailParams {
    codeGrpSeq: string | number;
}

/**
 * 코드 그룹 삽입 파라미터
 */
export interface InsertCodeGroupParams {
    codeGrpNm: string;           // 코드그룹명 (필수)
    codeGrpInfo?: string;        // 코드그룹설명
    useYn: 'Y' | 'N';            // 사용여부 (필수)
}

/**
 * 코드 그룹 수정 파라미터
 */
export interface UpdateCodeGroupParams {
    codeGrpSeq: string | number; // 코드그룹시퀀스 (필수)
    codeGrpNm: string;           // 코드그룹명 (필수)
    codeGrpInfo?: string;        // 코드그룹설명
    useYn: 'Y' | 'N';            // 사용여부 (필수)
}

/**
 * 코드 그룹 삽입/수정 응답
 */
export interface CodeGroupMutationResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

// ============================================================================
// Types & Interfaces - 코드 상세
// ============================================================================

/**
 * 코드 상세 정보
 */
export interface CodeDetail {
    cdSeq: number;               // 코드시퀀스
    codeGrpSeq: number | null;   // 코드그룹시퀀스
    cdNm: string;                // 코드명
    cd: string;                  // 코드값
    useYn: 'Y' | 'N';            // 사용여부
    regDd: string | null;        // 등록일시
    regNm: string | null;        // 등록자명
    codeGrpNm?: string | null;   // 코드그룹명 (목록 조회 시)
}

/**
 * 코드 목록 조회 응답
 */
export interface GetCodeListResponse {
    status: number;
    result: {
        codeList: {
            content: CodeDetail[];
            pageable: Pageable;
            totalElements: number;
            totalPages: number;
            last: boolean;
            sort: {
                sorted: boolean;
                unsorted: boolean;
                empty: boolean;
            };
            first: boolean;
            numberOfElements: number;
            size: number;
            number: number;
            empty: boolean;
        };
    };
}

/**
 * 코드 상세 조회 응답
 */
export interface GetCodeDetailResponse {
    status: number;
    result: CodeDetail;
}

/**
 * 코드 목록 조회 파라미터
 */
export interface GetCodeListParams {
    searchValue?: string;
    sort?: string;
    page?: number;
    size?: number;
}

/**
 * 코드 상세 조회 파라미터
 */
export interface GetCodeDetailParams {
    cdSeq: string | number;
}

/**
 * 코드 삽입 파라미터
 */
export interface InsertCodeParams {
    cdNm: string;           // 코드명 (필수)
    codeGrpSeq: string | number; // 코드그룹시퀀스 (필수)
    cd: string;             // 코드값 (필수)
}

/**
 * 코드 수정 파라미터
 */
export interface UpdateCodeParams {
    cdSeq: string | number; // 코드시퀀스 (필수)
    cdNm: string;           // 코드명 (필수)
    cd: string;             // 코드값 (필수)
    useYn: 'Y' | 'N';       // 사용여부 (필수)
}

/**
 * 코드 삽입/수정 응답
 */
export interface CodeMutationResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 카테고리 관리 -> 코드 관리 API Hook
 */
export const useIseCodeManagementApi = () => {
    const BASE_URL = `${process.env.NEXT_PUBLIC_ISE_API_URL || ''}/api/v1/ISE/cms/categoryManage/codeManage`;

    // ========================================================================
    // 코드 그룹 API
    // ========================================================================

    /**
     * 코드 그룹 목록 조회
     * GET /api/v1/ISE/cms/categoryManage/codeManage/GetCodeGruopList
     * 
     * @param params - 검색 및 페이지네이션 파라미터
     * @returns CodeGroup[]
     */
    const getCodeGroupList = async (params: GetCodeGroupListParams = {}): Promise<GetCodeGroupListResponse['result']['codeGruopList']> => {
        const endpoint = `${BASE_URL}/GetCodeGruopList`;

        const queryParams = {
            page: params.page ?? 0,
            size: params.size ?? 20,
            ...(params.searchValue && { searchValue: params.searchValue }),
            ...(params.sort && { sort: params.sort }),
        };

        console.log('📋 [getCodeGroupList] 요청 시작:', { endpoint, queryParams });

        const response = await axios.get<GetCodeGroupListResponse>(endpoint, {
            params: queryParams,
        });

        console.log('✅ [getCodeGroupList] 응답 받음:', response.data);

        return response.data.result.codeGruopList;
    };

    /**
     * 코드 그룹 상세 조회
     * GET /api/v1/ISE/cms/categoryManage/codeManage/GetCodeGruopDetail
     * 
     * @param params - codeGrpSeq
     * @returns CodeGroup
     */
    const getCodeGroupDetail = async (params: GetCodeGroupDetailParams): Promise<CodeGroup> => {
        const endpoint = `${BASE_URL}/GetCodeGruopDetail`;

        console.log('🔍 [getCodeGroupDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetCodeGroupDetailResponse>(endpoint, {
            params: { codeGrpSeq: params.codeGrpSeq },
        });

        console.log('✅ [getCodeGroupDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 코드 그룹 삽입
     * POST /api/v1/ISE/cms/categoryManage/codeManage/InsertCodeGruop
     * 
     * @param params - codeGrpNm, codeGrpInfo, useYn (query parameter로 전송)
     * @returns { resultMsg: string }
     * 
     * POST지만 Query Parameters로 전송됨
     */
    const insertCodeGroup = async (params: InsertCodeGroupParams): Promise<CodeGroupMutationResponse['result']> => {
        const endpoint = `${BASE_URL}/InsertCodeGruop`;

        console.log('➕ [insertCodeGroup] 요청 시작:', {
            endpoint,
            params,
        });

        // POST지만 query parameter로 전송
        const response = await axios.post<CodeGroupMutationResponse>(
            endpoint,
            null,
            { params }
        );

        console.log('✅ [insertCodeGroup] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 코드 그룹 수정
     * PUT /api/v1/ISE/cms/categoryManage/codeManage/UpdateCodeGruop
     * 
     * @param params - codeGrpSeq, codeGrpNm, codeGrpInfo, useYn (query parameter로 전송)
     * @returns { resultMsg: string }
     * 
     * PUT이지만 Query Parameters로 전송됨
     */
    const updateCodeGroup = async (params: UpdateCodeGroupParams): Promise<CodeGroupMutationResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdateCodeGruop`;

        console.log('✏️ [updateCodeGroup] 요청 시작:', {
            endpoint,
            params,
        });

        // PUT이지만 query parameter로 전송
        const response = await axios.put<CodeGroupMutationResponse>(
            endpoint,
            null,
            { params }
        );

        console.log('✅ [updateCodeGroup] 응답 받음:', response.data);

        return response.data.result;
    };

    // ========================================================================
    // 코드 상세 API
    // ========================================================================

    /**
     * 코드 목록 조회
     * GET /api/v1/ISE/cms/categoryManage/codeManage/GetCodeList
     * 
     * @param params - 검색 및 페이지네이션 파라미터
     * @returns CodeDetail[]
     */
    const getCodeList = async (params: GetCodeListParams = {}): Promise<GetCodeListResponse['result']['codeList']> => {
        const endpoint = `${BASE_URL}/GetCodeList`;

        const queryParams = {
            page: params.page ?? 0,
            size: params.size ?? 20,
            ...(params.searchValue && { searchValue: params.searchValue }),
            ...(params.sort && { sort: params.sort }),
        };

        console.log('📋 [getCodeList] 요청 시작:', { endpoint, queryParams });

        const response = await axios.get<GetCodeListResponse>(endpoint, {
            params: queryParams,
        });

        console.log('✅ [getCodeList] 응답 받음:', response.data);

        // 서버 래핑 형태가 {status, result: { codeList }} 라는 현재 타입 정의를 따른다고 가정
        return response.data.result.codeList;
    };


    /**
     * 코드 상세 조회
     * GET /api/v1/ISE/cms/categoryManage/codeManage/GetCodeDetail
     * 
     * @param params - cdSeq
     * @returns CodeDetail
     */
    const getCodeDetail = async (params: GetCodeDetailParams): Promise<CodeDetail> => {
        const endpoint = `${BASE_URL}/GetCodeDetail`;

        console.log('🔍 [getCodeDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetCodeDetailResponse>(endpoint, {
            params: { cdSeq: params.cdSeq },
        });

        console.log('✅ [getCodeDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 코드 삽입
     * POST /api/v1/ISE/cms/categoryManage/codeManage/InsertCode
     * 
     * @param params - cdNm, codeGrpSeq, cd (query parameter로 전송)
     * @returns { resultMsg: string }
     * 
     * POST지만 Query Parameters로 전송됨
     */
    const insertCode = async (params: InsertCodeParams): Promise<CodeMutationResponse['result']> => {
        const endpoint = `${BASE_URL}/InsertCode`;

        // codeGrpSeq를 string으로 명시적 변환 (API 문서에 따르면 string 타입)
        const queryParams = {
            cdNm: params.cdNm,
            codeGrpSeq: String(params.codeGrpSeq),
            cd: params.cd,
        };

        // 빈 값 체크
        if (!queryParams.codeGrpSeq || queryParams.codeGrpSeq === '0' || queryParams.codeGrpSeq === '') {
            console.error('❌ [insertCode] codeGrpSeq가 유효하지 않음:', queryParams.codeGrpSeq);
            throw new Error('코드그룹이 선택되지 않았습니다.');
        }

        if (!queryParams.cdNm || !queryParams.cd) {
            console.error('❌ [insertCode] 필수 파라미터 누락:', queryParams);
            throw new Error('필수 파라미터가 누락되었습니다.');
        }

        // URL에 query parameter 직접 추가
        const queryString = new URLSearchParams({
            cdNm: queryParams.cdNm,
            codeGrpSeq: queryParams.codeGrpSeq,
            cd: queryParams.cd,
        }).toString();

        const fullUrl = `${endpoint}?${queryString}`;

        console.log('➕ [insertCode] 요청 시작:', {
            endpoint,
            queryParams,
            originalParams: params,
            fullUrl,
        });

        // POST지만 query parameter로 전송 (URL에 직접 추가)
        const response = await axios.post<CodeMutationResponse>(
            fullUrl,
            null
        );

        console.log('✅ [insertCode] 응답 받음:', response.data);

        // 응답에서 실패 메시지가 있으면 에러로 처리하지 않고 그대로 반환
        // (status 200이지만 resultMsg에 실패 메시지가 있을 수 있음)
        return response.data.result;
    };

    /**
     * 코드 수정
     * PUT /api/v1/ISE/cms/categoryManage/codeManage/UpdateCode
     * 
     * @param params - cdSeq, cdNm, cd, useYn (request body로 전송)
     * @returns { resultMsg: string }
     * 
     * Request body로 JSON 전송
     */
    const updateCode = async (params: UpdateCodeParams): Promise<CodeMutationResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdateCode`;

        const requestBody = {
            cdSeq: params.cdSeq,
            cdNm: params.cdNm,
            cd: params.cd,
            useYn: params.useYn,
        };

        console.log('✏️ [updateCode] 요청 시작:', {
            endpoint,
            requestBody,
            originalParams: params,
        });

        // Request body로 JSON 전송
        const response = await axios.put<CodeMutationResponse>(
            endpoint,
            requestBody,
            {
                headers: {
                    'Content-Type': 'application/json;charset=UTF-8',
                },
            }
        );

        console.log('✅ [updateCode] 응답 받음:', response.data);

        return response.data.result;
    };

    // ========================================================================
    // 엑셀 다운로드 API
    // ========================================================================

    /**
     * 코드 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/categoryManage/codeManage/DownExcelCodeList
     * 
     * @returns Blob
     */
    const downExcelCodeList = async (): Promise<Blob> => {
        const endpoint = `${BASE_URL}/DownExcelCodeList`;

        console.log('📥 [downExcelCodeList] 요청 시작:', { endpoint });

        const response = await axios.get(endpoint, {
            responseType: 'blob',
        });

        console.log('✅ [downExcelCodeList] 응답 받음');

        return response.data;
    };

    return {
        // 코드 그룹
        getCodeGroupList,
        getCodeGroupDetail,
        insertCodeGroup,
        updateCodeGroup,
        // 코드 상세
        getCodeList,
        getCodeDetail,
        insertCode,
        updateCode,
        // 엑셀 다운로드
        downExcelCodeList,
    };
};

// ============================================================================
// Types & Interfaces - 활동표준화기구
// ============================================================================

/**
 * 활동표준화기구 정보
 */
export interface StandardOrg {
    seq: number;                  // 시퀀스
    stndOrg: string;              // 표준화기구 (01: 국제, 02: 사실, 03: 기타)
    orgNm: string;                // 기구명
    regDd: string | null;         // 등록일시
    regNm: string | null;         // 등록자명
    uptDd: string | null;         // 수정일시
    uptNm: string | null;         // 수정자명
    useYn: 'Y' | 'N';             // 사용여부
    ordr: number;                 // 순서
}

/**
 * 활동표준화기구 목록 조회 응답
 */
export interface GetStandardOrgListResponse {
    status: number;
    result: {
        standardOrgList: {
            content: StandardOrg[];
            pageable: Pageable;
            totalElements: number;
            totalPages: number;
            last: boolean;
            sort: {
                sorted: boolean;
                unsorted: boolean;
                empty: boolean;
            };
            first: boolean;
            numberOfElements: number;
            size: number;
            number: number;
            empty: boolean;
        };
    };
}

/**
 * 활동표준화기구 상세 조회 응답
 */
export interface GetStandardOrgDetailResponse {
    status: number;
    result: StandardOrg;
}

/**
 * 활동표준화기구 목록 조회 파라미터
 */
export interface GetStandardOrgListParams {
    page?: number;
    size?: number;
    searchValue?: string;
    searchKeyword?: string;
    startDate?: string;
    endDate?: string;
    sortDirection?: 'ASC' | 'DESC';
}

/**
 * 활동표준화기구 상세 조회 파라미터
 */
export interface GetStandardOrgDetailParams {
    seq: string | number;
}

/**
 * 활동표준화기구 삽입 파라미터
 */
export interface InsertStandardOrgParams {
    stndOrg: string;              // 표준화기구 (필수)
    orgNm: string;                // 기구명 (필수)
    ordr: number;                 // 순서 (필수)
    userId: string;               // 사용자ID (필수)
}

/**
 * 활동표준화기구 수정 파라미터
 */
export interface UpdateStandardOrgParams {
    seq: string | number;         // 시퀀스 (필수)
    stndOrg: string;              // 표준화기구 (필수)
    orgNm: string;                // 기구명 (필수)
    useYn: 'Y' | 'N';             // 사용여부 (필수)
    ordr: number;                 // 순서 (필수)
    userId: string;               // 사용자ID (필수)
}

/**
 * 활동표준화기구 삽입/수정 응답
 */
export interface StandardOrgMutationResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

// ============================================================================
// API Functions - 활동표준화기구
// ============================================================================

/**
 * ISE CMS 카테고리 관리 -> 활동표준화기구 API Hook
 */
export const useIseStandardOrgApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/categoryManage/standardOrg';

    /**
     * 활동표준화기구 목록 조회
     * GET /api/v1/ISE/cms/categoryManage/standardOrg/GetStandardOrgList
     * 
     * @param params - 페이지네이션 파라미터
     * @returns StandardOrg[]
     */
    const getStandardOrgList = async (params: GetStandardOrgListParams = {}): Promise<GetStandardOrgListResponse['result']['standardOrgList']> => {
        const endpoint = `${BASE_URL}/GetStandardOrgList`;

        const queryParams: Record<string, string | number> = {
            page: params.page ?? 0,
            size: params.size ?? 20,
        };

        if (params.searchValue) {
            queryParams.searchValue = params.searchValue;
        }

        if (params.searchKeyword) {
            queryParams.searchKeyword = params.searchKeyword;
        }

        if (params.startDate) {
            queryParams.startDate = params.startDate;
        }

        if (params.endDate) {
            queryParams.endDate = params.endDate;
        }

        if (params.sortDirection) {
            queryParams.sortDirection = params.sortDirection;
        }

        console.log('📋 [getStandardOrgList] 요청 시작:', { endpoint, queryParams });

        const response = await axios.get<GetStandardOrgListResponse>(endpoint, {
            params: queryParams,
        });

        console.log('✅ [getStandardOrgList] 응답 받음:', response.data);

        return response.data.result.standardOrgList;
    };

    /**
     * 활동표준화기구 상세 조회
     * GET /api/v1/ISE/cms/categoryManage/standardOrg/GetStandardOrgDetail
     * 
     * @param params - seq
     * @returns StandardOrg
     */
    const getStandardOrgDetail = async (params: GetStandardOrgDetailParams): Promise<StandardOrg> => {
        const endpoint = `${BASE_URL}/GetStandardOrgDetail`;

        console.log('🔍 [getStandardOrgDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetStandardOrgDetailResponse>(endpoint, {
            params: { seq: params.seq },
        });

        console.log('✅ [getStandardOrgDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 활동표준화기구 삽입
     * POST /api/v1/ISE/cms/categoryManage/standardOrg/InsertStandardOrgList
     * 
     * @param params - stndOrg, orgNm, ordr, userId (query parameter로 전송)
     * @returns { resultMsg: string }
     * 
     * POST지만 Query Parameters로 전송됨
     */
    const insertStandardOrg = async (params: InsertStandardOrgParams): Promise<StandardOrgMutationResponse['result']> => {
        const endpoint = `${BASE_URL}/InsertStandardOrgList`;

        console.log('➕ [insertStandardOrg] 요청 시작:', {
            endpoint,
            params,
        });

        // POST지만 query parameter로 전송
        const response = await axios.post<StandardOrgMutationResponse>(
            endpoint,
            null,
            { params }
        );

        console.log('✅ [insertStandardOrg] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 활동표준화기구 수정
     * PUT /api/v1/ISE/cms/categoryManage/standardOrg/UpdateStandardOrg
     * 
     * @param params - seq, stndOrg, orgNm, useYn, ordr, userId (query parameter로 전송)
     * @returns { resultMsg: string }
     * 
     * PUT이지만 Query Parameters로 전송됨
     */
    const updateStandardOrg = async (params: UpdateStandardOrgParams): Promise<StandardOrgMutationResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdateStandardOrg`;

        console.log('✏️ [updateStandardOrg] 요청 시작:', {
            endpoint,
            params,
        });

        // PUT이지만 query parameter로 전송
        const response = await axios.put<StandardOrgMutationResponse>(
            endpoint,
            null,
            { params }
        );

        console.log('✅ [updateStandardOrg] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 활동표준화기구 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/categoryManage/standardOrg/DownExcelStandardOrgList
     * 
     * @returns Blob
     */
    const downExcelStandardOrgList = async (): Promise<Blob> => {
        const endpoint = `${BASE_URL}/DownExcelStandardOrgList`;

        console.log('📥 [downExcelStandardOrgList] 요청 시작:', { endpoint });

        const response = await axios.get(endpoint, {
            responseType: 'blob',
        });

        console.log('✅ [downExcelStandardOrgList] 응답 받음');

        return response.data;
    };

    return {
        getStandardOrgList,
        getStandardOrgDetail,
        insertStandardOrg,
        updateStandardOrg,
        downExcelStandardOrgList,
    };
};
