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
    page?: number;      // Zero-based page index (0..N)
    size?: number;      // The size of the page to be returned
    sort?: string[];    // Sorting criteria
}

/**
 * 전문가소속기관 정보 (목록용)
 */
export interface ExpertsOrganMngInfo {
    expUnitOrgUptReqSeq: number;    // 전문가 소속기관 변경 신청서 시퀀스
    reqNm: string;                  // 요청자 성명
    uptBefOrgNm: string | null;     // 변경 전 기관명
    uptBefPstn: string | null;      // 변경 전 직위
    uptBefEml: string | null;       // 변경 전 이메일
    stu: string;                    // 상태 (01: 대기, 02: 승인, 03: 반려)
    expertClass: string | null;     // 전문가 분류 (전문가, 명장)
    reqDd: string | null;           // 요청일 (ISO 8601)
    apprDd: string | null;          // 승인일 (ISO 8601)
}

/**
 * 전문가소속기관 목록 조회 응답
 */
export interface GetExpertsOrganMngListResponse {
    status: number;
    result: {
        expertsOrganMngList: {
            content: ExpertsOrganMngInfo[];
            pageable: {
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
            };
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
 * 전문가소속기관 상세 조회 파라미터
 */
export interface GetExpertsOrganMngDetailParams {
    expUnitOrgUptReqSeq: string;  // 전문가 소속기관 변경 신청서 시퀀스 (required)
}

/**
 * 전문가소속기관 상세 정보
 */
export interface ExpertsOrganMngDetail {
    expSeq: number;                 // 전문가 시퀀스
    expUnitOrgUptReqSeq: number;    // 전문가 소속기관 변경 신청서 시퀀스
    reqNm: string;                  // 요청자 성명
    uptBefOrgNm: string;            // 변경 전 기관명
    uptBefPstn: string;             // 변경 전 직위
    uptBefTelNum: string;           // 변경 전 전화번호
    uptBefEml: string;              // 변경 전 이메일
    uptAftOrgNm: string;            // 변경 후 기관명
    uptAftPstn: string;             // 변경 후 직위
    uptAftTelNum: string;           // 변경 후 전화번호
    uptAftEml: string;              // 변경 후 이메일
    uptResn: string;                // 변경 사유
    reqNmSign: string;              // 요청자 서명/이름
    reqDd: string;                  // 요청일 (ISO 8601)
    regNm: string;                  // 등록자명
    regDd: string;                  // 등록일 (ISO 8601)
    uptNm: string;                  // 수정자명
    uptDd: string;                  // 수정일 (ISO 8601)
    delYn: 'Y' | 'N';               // 삭제 여부
    apprDd: string | null;          // 승인일 (ISO 8601)
    stu: string;                    // 상태 (01: 대기, 02: 승인, 03: 반려)
    apprResn: string | null;        // 승인 사유
    prfData: string;                // 증빙 데이터
    fileId: string | null;          // 파일 ID
}

/**
 * 전문가소속기관 상세 조회 응답
 */
export interface GetExpertsOrganMngDetailResponse {
    status: number;
    result: ExpertsOrganMngDetail;
}

/**
 * 전문가소속기관 목록 수정 파라미터
 */
export interface UpdateExpertsOrganMngListParams {
    updateList: string;  // 수정 대상 목록 (required) - 시퀀스 번호
}

/**
 * 전문가소속기관 목록 수정 응답
 */
export interface UpdateExpertsOrganMngListResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

// ============================================================================
// Types & Interfaces - 연간 접수기간 설정
// ============================================================================

/**
 * 연간접수기간 조회 파라미터
 */
export interface GetAnnualApplicationPeriodParams {
    confYy: string;  // 설정년도 (required)
}

/**
 * 연간접수기간 정보
 */
export interface AnnualApplicationPeriod {
    confYy: string;             // 설정년도
    expStndPerd1: string;       // 전문가 표준 기간 시작일 (ISO 8601)
    expStndPerd2: string;       // 전문가 표준 기간 종료일 (ISO 8601)
    gexpStndPerd1: string;      // 일반 전문가 표준 기간 시작일 (ISO 8601)
    gexpStndPerd2: string;      // 일반 전문가 표준 기간 종료일 (ISO 8601)
    actPlanReptPerd1: string;   // 활동 계획 보고 기간 시작일 (ISO 8601)
    actPlanReptPerd2: string;   // 활동 계획 보고 기간 종료일 (ISO 8601)
    entEpnReqPerd1: string;     // 참가 경비 요청 기간 시작일 (ISO 8601)
    entEpnReqPerd2: string;     // 참가 경비 요청 기간 종료일 (ISO 8601)
    mtrgReqPerd1: string;       // 멘토링 요청 기간 시작일 (ISO 8601)
    mtrgReqPerd2: string;       // 멘토링 요청 기간 종료일 (ISO 8601)
}

/**
 * 연간접수기간 조회 응답
 */
export interface GetAnnualApplicationPeriodResponse {
    status: number;
    result: AnnualApplicationPeriod;
}

/**
 * 연간접수기간 삽입/수정 파라미터
 */
export interface InsertAnnualApplicationPeriodParams {
    confYy: string;             // 설정년도 (required)
    expStndPerd1?: string;      // 표준전문가 접수기간 시작일 (예: "2025-10-01 00:00:00")
    expStndPerd2?: string;      // 표준전문가 접수기간 종료일 (예: "2025-10-31 00:00:00")
    gexpStndPerd1?: string;     // 명장 전문가 접수기간 시작일 (예: "2025-10-13 00:00:00")
    gexpStndPerd2?: string;     // 명장 전문가 접수기간 종료일 (예: "2025-10-31 00:00:00")
    actPlanReptPerd1?: string;  // 연간활동 계획서 접수기간 시작일 (예: "2025-10-26 00:00:00")
    actPlanReptPerd2?: string;  // 연간활동 계획서 접수기간 종료일 (예: "2025-10-28 00:00:00")
    entEpnReqPerd1?: string;    // 참가경비 국제회의 기간 시작일 (예: "2025-02-06 00:00:00")
    entEpnReqPerd2?: string;    // 참가경비 국제회의 기간 종료일 (예: "2025-07-17 00:00:00")
    mtrgReqPerd1?: string;      // 멘토링 신청 접수기간 시작일 (예: "2025-06-23 00:00:00")
    mtrgReqPerd2?: string;      // 멘토링 신청 접수기간 종료일 (예: "2025-10-29 00:00:00")
    userId?: string;            // 사용자 ID (예: "aaron")
}

/**
 * 연간접수기간 삽입/수정 응답
 */
export interface InsertAnnualApplicationPeriodResponse {
    status: number;
    result: {
        resultMsg: string;  // 예: "연간접수기간 등록에 성공하였습니다."
    };
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 표준화 전문가 활동 API Hook
 */
export const useIseExpertActivitiesApi = () => {
    const BASE_URL = `${process.env.NEXT_PUBLIC_ISE_API_URL || ''}/api/v1/ISE/cms/standardExpertAct`;

    // ========================================================================
    // 전문가 소속기간 관리
    // ========================================================================

    /**
     * 전문가소속기관 목록 조회
     * GET /api/v1/ISE/cms/standardExpertAct/expertsOrganMng/GetExpertsOrganMngList
     * 
     * @param params - page, size, sort (페이지네이션 파라미터)
     * @returns expertsOrganMngList (Spring Data Page 객체)
     */
    const getExpertsOrganMngList = async (params?: GetExpertsOrganMngListParams) => {
        const endpoint = `${BASE_URL}/expertsOrganMng/GetExpertsOrganMngList`;

        console.log('🏢 [getExpertsOrganMngList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetExpertsOrganMngListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getExpertsOrganMngList] 응답 받음:', response.data);

        return response.data.result.expertsOrganMngList;
    };

    /**
     * 전문가소속기관 상세 조회
     * GET /api/v1/ISE/cms/standardExpertAct/expertsOrganMng/GetExpertsOrganMngDetail
     * 
     * @param params - expUnitOrgUptReqSeq (전문가 소속기관 변경 신청서 시퀀스) - required
     * @returns ExpertsOrganMngDetail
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

        return response.data.result;
    };

    /**
     * 전문가소속기관 목록 수정
     * PUT /api/v1/ISE/cms/standardExpertAct/expertsOrganMng/UpdateExpertsOrganMngList
     * 
     * @param params - updateList (수정 대상 목록 - 시퀀스 번호) - required
     * @returns { resultMsg: string }
     * 
     * PUT이지만 Query Parameters로 전송됨
     */
    const updateExpertsOrganMngList = async (params: UpdateExpertsOrganMngListParams): Promise<UpdateExpertsOrganMngListResponse['result']> => {
        const endpoint = `${BASE_URL}/expertsOrganMng/UpdateExpertsOrganMngList`;

        console.log('✏️ [updateExpertsOrganMngList] 요청 시작:', {
            endpoint,
            params,
        });

        // PUT이지만 query parameter로 전송
        const response = await axios.put<UpdateExpertsOrganMngListResponse>(
            endpoint,
            null,
            { params }
        );

        console.log('✅ [updateExpertsOrganMngList] 응답 받음:', response.data);

        return response.data.result;
    };

    // ========================================================================
    // 연간 접수기간 설정
    // ========================================================================

    /**
     * 연간접수기간 조회
     * GET /api/v1/ISE/cms/standardExpertAct/annualApplicationPeriod/GetAnnualApplicationPeriod
     * 
     * @param params - confYy (설정년도) - required
     * @returns AnnualApplicationPeriod
     */
    const getAnnualApplicationPeriod = async (params: GetAnnualApplicationPeriodParams): Promise<AnnualApplicationPeriod> => {
        const endpoint = `${BASE_URL}/annualApplicationPeriod/GetAnnualApplicationPeriod`;

        console.log('📅 [getAnnualApplicationPeriod] 요청 시작:', { 
            endpoint,
            params 
        });

        const response = await axios.get<GetAnnualApplicationPeriodResponse>(endpoint, {
            params,
        });

        console.log('✅ [getAnnualApplicationPeriod] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 연간접수기간 삽입/수정
     * POST /api/v1/ISE/cms/standardExpertAct/annualApplicationPeriod/InsertAnnualApplicationPeriod
     * 
     * @param params - confYy(required), 각 기간 시작일/종료일, userId
     * @returns { resultMsg: string }
     * 
     * POST지만 Query Parameters로 전송됨
     * 날짜 형식: "YYYY-MM-DD HH:mm:ss" (예: "2025-10-01 00:00:00")
     */
    const insertAnnualApplicationPeriod = async (params: InsertAnnualApplicationPeriodParams): Promise<InsertAnnualApplicationPeriodResponse['result']> => {
        const endpoint = `${BASE_URL}/annualApplicationPeriod/InsertAnnualApplicationPeriod`;

        console.log('➕ [insertAnnualApplicationPeriod] 요청 시작:', {
            endpoint,
            params,
        });

        // POST지만 query parameter로 전송
        const response = await axios.post<InsertAnnualApplicationPeriodResponse>(
            endpoint,
            null,
            { params }
        );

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


