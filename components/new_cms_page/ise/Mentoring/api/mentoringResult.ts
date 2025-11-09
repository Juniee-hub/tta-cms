'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 멘토링 관리 -> 결과 관리 API
 * 
 * 결과 목록 조회/상세/수정
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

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
 * 결과 목록 조회 파라미터
 */
export interface GetResultListParams {
    mtrgActBdwn?: string;                    // 멘토링 활동 내역
    nm?: string;                              // 이름
    orderColumn?: 'NM' | 'MTRG_ACT_BDWN' | 'REG_DD';  // 정렬 기준 컬럼명
    orderDirection?: 'ASC' | 'DESC';          // 정렬 방향
    page?: number;                            // Zero-based page index (0..N)
    size?: number;                            // The size of the page to be returned
    sort?: string[];                          // Sorting criteria
}

/**
 * 결과 정보 (목록용)
 */
export interface ResultInfo {
    mtrgResultSeq: number;    // 결과 시퀀스
    nm?: string;              // 이름
    pstn?: string;            // 직위
    birtDd?: string;          // 생년월일 (ISO 8601)
    unit?: string;            // 소속
    expSeq?: number;          // 전문가 시퀀스
    mtrgActBdwn?: string;     // 멘토링 활동 내역
    stu?: string;             // 상태 (01: 대기, 02: 승인, 03: 반려)
    regDd?: string;           // 등록일 (ISO 8601)
}

/**
 * 결과 목록 조회 응답
 */
export interface GetResultListResponse {
    status: number;
    result: {
        resultList: {
            content: ResultInfo[];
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
 * 결과 상세 조회 파라미터
 */
export interface GetResultDetailParams {
    mtrgResultSeq: string;  // 멘토링 결과 시퀀스 (required)
}

/**
 * 결과 상세 정보
 */
export interface ResultDetail {
    mtrgResultSeq: number;
    nm: string;               // 이름
    pstn: string;             // 직위
    birtDd: string;           // 생년월일 (ISO 8601)
    unit: string;             // 소속
    expSeq: number;           // 전문가 시퀀스
    fileGrpSeq?: number | null;     // 파일 그룹 시퀀스
    agreementFileGrpSeq?: number | null;  // 개인정보수집 이용동의서 파일 그룹 시퀀스
}

/**
 * 결과 상세 조회 응답
 */
export interface GetResultDetailResponse {
    status: number;
    result: ResultDetail | null;
}

/**
 * 결과 목록 수정 파라미터
 */
export interface UpdateResultListParams {
    updateResultList: Array<{
        stu: '01' | '02' | '03';   // 상태 (01: 대기, 02: 승인, 03: 반려)
        mtrgResultSeq: number;     // 결과 시퀀스
        apprDd?: string | null;    // 승인 일시
        apprId?: string;           // 승인자 ID
    }>;
}

/**
 * 결과 목록 수정 응답
 */
export interface UpdateResultListResponse {
    status: number;
    result?: {
        resultMsg?: string;
    };
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 멘토링 관리 -> 결과 관리 API Hook
 */
export const useIseMentoringResultApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/mentoringMng/resultMng';

    /**
     * 결과 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/resultMng/GetResultList
     * 
     * @param params - mtrgActBdwn, nm, orderColumn, orderDirection, page, size
     * @returns resultList (Spring Data Page 객체)
     */
    const getResultList = async (params?: GetResultListParams) => {
        const endpoint = `${BASE_URL}/GetResultList`;

        console.log('📋 [getResultList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetResultListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getResultList] 응답 받음:', response.data);

        return response.data.result.resultList;
    };

    /**
     * 결과 상세 조회
     * GET /api/v1/ISE/cms/mentoringMng/resultMng/GetResultDetail
     * 
     * @param params - mtrgResultSeq (멘토링 결과 시퀀스) - required
     * @returns ResultDetail | null
     */
    const getResultDetail = async (params: GetResultDetailParams): Promise<ResultDetail | null> => {
        const endpoint = `${BASE_URL}/GetResultDetail`;

        console.log('🔍 [getResultDetail] 요청 시작:', {
            endpoint,
            params,
            mtrgResultSeq: params.mtrgResultSeq,
        });

        const response = await axios.get<GetResultDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getResultDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 결과 목록 수정
     * PUT /api/v1/ISE/cms/mentoringMng/resultMng/UpdateResultList
     * 
     * @param params - updateResultList (array[object]) - Request Body(JSON) 전송
     * @returns { resultMsg?: string }
     */
    const updateResultList = async (params: UpdateResultListParams): Promise<UpdateResultListResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdateResultList`;

        console.log('✏️ [updateResultList] 요청 시작:', {
            endpoint,
            body: params,
        });

        const response = await axios.put<UpdateResultListResponse>(endpoint, params, {
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        });

        console.log('✅ [updateResultList] 응답 받음:', response.data);

        return response.data.result;
    };

    return {
        getResultList,
        getResultDetail,
        updateResultList,
    };
};

