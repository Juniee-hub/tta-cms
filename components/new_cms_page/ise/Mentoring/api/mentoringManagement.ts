'use client';

import { useCallback, useMemo } from 'react';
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
 * 계획 목록 조회 파라미터
 */
export interface GetPlanListParams {
    searchCond?: 'MTOR_NM' | 'MTRG_DET_AREA' | 'ACTAREA' | 'NULL';  // 검색 조건
    searchText?: string;                // 검색어
    searchGrp?: string;                 // 코드 그룹 검색 (26: 멘토링 구분, 27: 대분류)
    searchCd?: string;                  // 코드값 필터
    orderColumn?: 'MTOR_NM' | 'REG_DD'; // 정렬 컬럼
    orderDirection?: 'ASC' | 'DESC';    // 정렬 방향
    searchStndOrg?: string;             // 표준화 기구 검색 (표준화 기구 코드)
    page?: number;                      // Zero-based page index (0..N)
    size?: number;                      // The size of the page to be returned
    sort?: string[];                    // Sorting criteria
}

/**
 * 계획 정보 (목록용)
 */
export interface PlanInfo {
    mtrgPlanSeq: number;        // 멘토링 계획 시퀀스
    actarea?: string;           // 대분류 (활동 영역)
    mtrgDetArea?: string;       // 세부 분야
    stndOrg?: string;           // 목표 표준화기구
    mtrglv?: string;            // 멘토링 구분
    mtorNm?: string;            // 멘토 이름
    stu?: string;               // 상태 (01: 대기, 02: 승인, 03: 반려)
    reqDd?: string;             // 신청일자 (등록일)
    regDd?: string;             // 등록일 (ISO 8601)
    modDate?: string;           // 수정일
}

/**
 * 계획 목록 조회 응답
 */
export interface GetPlanListResponse {
    status: number;
    result: {
        planList: {
            content: PlanInfo[];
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
 * 계획 상세 조회 파라미터
 */
export interface GetPlanDetailParams {
    mtrgPlanSeq: string;  // 멘토링 계획 시퀀스 (required)
}

/**
 * 계획 상세 정보
 */
export interface PlanDetail {
    mtrgPlanSeq: number;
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
    result: PlanDetail | null;  // null일 수 있음
}

/**
 * 계획 목록 수정 파라미터
 */
export interface UpdatePlanListParams {
    updatePlanList: Array<{
        mtrgPlanSeq?: number;
        [key: string]: any;
    }>;
}

/**
 * 계획 목록 수정 응답
 */
export interface UpdatePlanListResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

/**
 * 계획 목록 엑셀 다운로드 파라미터
 */
export interface DownExcelPlanListParams {
    searchCond?: 'MTOR_NM' | 'MTRG_DET_AREA' | 'ACTAREA' | 'NULL';  // 검색 조건
    searchText?: string;                // 검색어
    searchGrp?: string;                 // 코드 그룹 검색 (26: 멘토링 구분, 27: 대분류)
    searchCd?: string;                  // 코드값 필터
    orderColumn?: 'MTOR_NM' | 'REG_DD'; // 정렬 컬럼
    orderDirection?: 'ASC' | 'DESC';    // 정렬 방향
    searchStndOrg?: string;             // 표준화 기구 검색 (표준화 기구 코드)
}

// ============================================================================
// API Functions
// ============================================================================

const BASE_URL = '/api/v1/ISE/cms/mentoringMng/planMng';

/**
 * ISE CMS 멘토링 관리 -> 계획 관리 API Hook
 */
export const useIseMentoringManagementApi = () => {

    /**
     * 계획 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/planMng/GetPlanList
     * 
     * @param params - searchCond, searchText, searchGrp, searchCd, orderColumn, orderDirection, searchStndOrg, page, size
     * @returns planList (Spring Data Page 객체)
     */
    const getPlanList = useCallback(async (params?: GetPlanListParams) => {
        const endpoint = `${BASE_URL}/GetPlanList`;

        console.log('📋 [getPlanList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetPlanListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getPlanList] 응답 받음:', response.data);

        return response.data.result.planList;
    }, []);

    /**
     * 계획 상세 조회
     * GET /api/v1/ISE/cms/mentoringMng/planMng/GetPlanDetail
     * 
     * @param params - mtrgPlanSeq (멘토링 계획 시퀀스) - required
     * @returns PlanDetail | null
     */
    const getPlanDetail = useCallback(async (params: GetPlanDetailParams): Promise<PlanDetail | null> => {
        const endpoint = `${BASE_URL}/GetPlanDetail`;

        console.log('🔍 [getPlanDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetPlanDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getPlanDetail] 응답 받음:', response.data);

        return response.data.result;
    }, []);

    /**
     * 계획 목록 수정
     * PUT /api/v1/ISE/cms/mentoringMng/planMng/UpdatePlanList
     * 
     * @param params - updatePlanList (array[object]) - Request Body로 전송
     * @returns { resultMsg: string }
     */
    const updatePlanList = useCallback(async (params: UpdatePlanListParams): Promise<UpdatePlanListResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdatePlanList`;

        console.log('✏️ [updatePlanList] 요청 시작:', {
            endpoint,
            body: params,
        });

        const response = await axios.put<UpdatePlanListResponse>(endpoint, params, {
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        });

        console.log('✅ [updatePlanList] 응답 받음:', response.data);

        return response.data.result;
    }, []);

    /**
     * 계획 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/mentoringMng/planMng/DownExcelPlanList
     * 
     * @param params - searchCond, searchText, searchGrp, searchCd, orderColumn, orderDirection, searchStndOrg
     */
    const downExcelPlanList = useCallback(async (params?: DownExcelPlanListParams): Promise<Blob> => {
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
    }, []);

    return useMemo(() => ({
        getPlanList,
        getPlanDetail,
        updatePlanList,
        downExcelPlanList,
    }), [getPlanList, getPlanDetail, updatePlanList, downExcelPlanList]);
};


