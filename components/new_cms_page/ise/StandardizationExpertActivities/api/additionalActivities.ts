'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 표준화 전문가 활동 추가 API
 * 
 * 출장 경비 신청, 활동 결과 보고, 출장신청 수요조사, 출장 변경 신청,
 * 분기별 수요조사 일정 관리, 수임 실적, 연간 활동 계획서
 */

// ============================================================================
// Types & Interfaces - 출장 경비 신청
// ============================================================================

/**
 * 출장 경비 신청 항목
 */
export interface TripExpensesApplication {
    dmdReshNm: string;              // 수요조사명
    dmdReshSsnSeq: number;          // 수요조사 시퀀스
    perdDd1: string;                // 기간 시작일 (ISO 8601)
    perdDd2: string;                // 기간 종료일 (ISO 8601)
    metgNm: string;                 // 회의명
    metgPerdDd1: string;            // 회의 기간 시작일 (ISO 8601)
    metgPerdDd2: string;            // 회의 기간 종료일 (ISO 8601)
    metgPlac: string;               // 회의 장소
    stu: string;                    // 상태
    expSeq: number;                 // 전문가 시퀀스
    regDd: string;                  // 등록일 (ISO 8601)
    uptDd: string;                  // 수정일 (ISO 8601)
    stndMetgEntEpnReqSeq: number;   // 국제표준화회의 참가 경비 신청서 시퀀스
    interStndMetgActPlanSeq: number; // 국제 표준화 회의 활동 계획 시퀀스
    nm: string;                     // 성명
}

/**
 * 페이지네이션 정보
 */
export interface Pageable {
    pageNumber: number;
    pageSize: number;
    sort: {
        sorted: boolean;
        unsorted: boolean;
        empty: boolean;
    };
    paged: boolean;
    unpaged: boolean;
    offset: number;
}

/**
 * 출장 경비 신청 목록 조회 파라미터
 */
export interface GetTripExpensesApplicationListParams {
    dmdReshNm?: string;     // 수요조사명 검색어
    metgNm?: string;        // 회의명 검색어
    metgPlac?: string;      // 회의 장소 검색어
    nm?: string;            // 성명 검색어
    sortField?: 'DMD_RESH_NM' | 'REG_DD';  // 정렬 컬럼
    sortDirection?: 'ASC' | 'DESC';        // 정렬 방향
    page?: number;          // Zero-based page index (0..N)
    size?: number;          // The size of the page to be returned
    sort?: string[];        // Sorting criteria in the format: property,(asc|desc)
}

/**
 * 출장 경비 신청 목록 응답
 */
export interface GetTripExpensesApplicationListResponse {
    status: number;
    result: {
        tripExpensesApplicationList: {
            totalElements: number;
            totalPages: number;
            pageable: Pageable;
            sort: {
                sorted: boolean;
                unsorted: boolean;
                empty: boolean;
            };
            first: boolean;
            numberOfElements: number;
            last: boolean;
            size: number;
            content: TripExpensesApplication[];
            number: number;
            empty: boolean;
        };
    };
}

/**
 * 출장 경비 신청 상세 조회 파라미터
 */
export interface GetTripExpensesApplicationDetailParams {
    stndMetgEntEpnReqSeq: string; // 국제표준화회의 참가 경비 신청서 시퀀스 (required)
}

/**
 * 엑셀 다운로드 파라미터
 */
export interface DownExcelTripExpensesApplicationListParams {
    dmdReshNm?: string;     // 수요조사명 검색어
    metgNm?: string;        // 회의명 검색어
    metgPlac?: string;      // 회의 장소 검색어
    nm?: string;            // 성명 검색어
    sortField?: 'DMD_RESH_NM' | 'REG_DD';  // 정렬 컬럼
    sortDirection?: 'ASC' | 'DESC';        // 정렬 방향
}

/**
 * 출장 경비 신청 목록 수정 파라미터
 */
export interface UpdateTripExpensesApplicationListParams {
    updateList: Array<{
        stndMetgEntEpnReqSeq?: number;
        [key: string]: any; // 기타 업데이트 가능한 필드들
    }>;
}

/**
 * 출장 경비 신청 목록 수정 응답
 */
export interface UpdateTripExpensesApplicationListResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

// ============================================================================
// Types & Interfaces - 활동 결과 보고
// ============================================================================

/**
 * 활동 결과 보고 상세 정보
 */
export interface ActResultReportDetail {
    stndMetgEntReltRptSeq: number;  // 국제표준화회의 참가 결과 보고서 시퀀스
    unit: string;                   // 소속
    pstn: string;                   // 직위
    nm: string;                     // 성명
    telNum: string;                 // 전화번호
    cdNm: string;                   // 코드명 (예: 사실표준화)
    orgNm: string;                  // 기구명 (예: IEEE)
    metgNm: string;                 // 회의명
    metgPerdDd1: string;            // 회의 기간 시작일 (ISO 8601)
    metgPerdDd2: string;            // 회의 기간 종료일 (ISO 8601)
    entType: string;                // 참가 유형 (예: 대면)
    accoHold: string;               // 계좌 보유자
    bankNm: string;                 // 은행명
    accoNum: string;                // 계좌번호
    reqDd: string;                  // 요청일 (ISO 8601)
    reqNmSign: string;              // 요청자 서명/이름
    stndMetgEntEpnReqSeq: number;   // 국제표준화회의 참가 경비 신청서 시퀀스
    reqUnitOrgChf: string;          // 요청 단위 기관장
    expSeq: number;                 // 전문가 시퀀스
    regPay: number;                 // 등록비
}

/**
 * 활동 결과 보고 항목 (목록용)
 */
export interface ActResultReport {
    stndMetgEntReltRptSeq: number;  // 국제표준화회의 참가 결과 보고서 시퀀스
    nm: string;                     // 성명
    metgNm: string;                 // 회의명
    metgPlac?: string;              // 회의 장소
    dmdReshNm?: string;             // 수요조사명
    regDd: string;                  // 등록일 (ISO 8601)
    uptDd?: string;                 // 수정일 (ISO 8601)
}

/**
 * 활동 결과 보고 목록 조회 파라미터
 */
export interface GetActResultReportListParams {
    dmdReshNm?: string;     // 수요조사명 검색어
    metgNm?: string;        // 회의명 검색어
    metgPlac?: string;      // 회의 장소 검색어
    nm?: string;            // 성명 검색어
    sortField?: 'DMD_RESH_NM' | 'REG_DD';  // 정렬 컬럼
    sortDirection?: 'ASC' | 'DESC';        // 정렬 방향
    page?: number;          // Zero-based page index (0..N)
    size?: number;          // The size of the page to be returned
    sort?: string[];        // Sorting criteria
}

/**
 * 활동 결과 보고 목록 조회 응답
 */
export interface GetActResultReportListResponse {
    status: number;
    result: {
        actResultReportList: {
            content: ActResultReport[];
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
 * 활동 결과 보고 상세 조회 파라미터
 */
export interface GetActResultReportDetailParams {
    stndMetgEntReltRptSeq: string; // 국제표준화회의 참가 결과 보고서 시퀀스 (required)
}

/**
 * 활동 결과 보고 상세 조회 응답
 */
export interface GetActResultReportDetailResponse {
    status: number;
    result: ActResultReportDetail;
}

/**
 * 활동 결과 보고 엑셀 다운로드 파라미터
 */
export interface DownExcelActResultReportListParams {
    dmdReshNm?: string;     // 수요조사명 검색어
    metgNm?: string;        // 회의명 검색어
    metgPlac?: string;      // 회의 장소 검색어
    nm?: string;            // 성명 검색어
    sortField?: 'DMD_RESH_NM' | 'REG_DD';  // 정렬 컬럼
    sortDirection?: 'ASC' | 'DESC';        // 정렬 방향
}

// ============================================================================
// Types & Interfaces - 활동 중지
// ============================================================================

/**
 * 활동 중지 상세 정보
 */
export interface ActStopDetail {
    expDropReqSeq: number;      // 전문가 탈퇴신청서 시퀀스
    nm: string;                 // 성명
    unit: string;               // 소속
    telNum: string | null;      // 전화번호
    eml: string;                // 이메일
    pstn: string;               // 직위
    actStopResn: string;        // 활동 중지 사유
    reqDd: string;              // 요청일 (ISO 8601)
    reqNmSign: string;          // 요청자 서명/이름
    reqUnitOrgChf: string;      // 요청 단위 기관장
    regNm: string;              // 등록자명
    regDd: string;              // 등록일 (ISO 8601)
    apprDd: string | null;      // 승인일 (ISO 8601)
    stu: string | null;         // 상태
    fileId: string | null;      // 파일 ID
}

/**
 * 활동 중지 항목 (목록용)
 */
export interface ActStop {
    expDropReqSeq: number;      // 전문가 탈퇴신청서 시퀀스
    frmSeq: number;             // 양식 시퀀스
    nm: string;                 // 성명
    pstn: string;               // 직위
    unit: string;               // 소속
    eml: string;                // 이메일
    stu: string;                // 상태
    regDd: string;              // 등록일 (ISO 8601)
    apprDd: string;             // 승인일 (ISO 8601)
}

/**
 * 활동 중지 목록 조회 파라미터
 */
export interface GetActStopListParams {
    nm?: string;                // 성명 검색어
    unit?: string;              // 소속 검색어
    orderBy?: string;           // 정렬 기준 (예: REG_DD)
    orderDir?: 'ASC' | 'DESC';  // 정렬 방향
    page?: number;              // Zero-based page index (0..N)
    size?: number;              // The size of the page to be returned
    sort?: string[];            // Sorting criteria
}

/**
 * 활동 중지 목록 조회 응답
 */
export interface GetActStopListResponse {
    status: number;
    result: {
        actStopList: {
            content: ActStop[];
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
 * 활동 중지 상세 조회 파라미터
 */
export interface GetActStopDetailParams {
    expDropReqSeq: string;  // 전문가 탈퇴신청서 시퀀스 (required)
}

/**
 * 활동 중지 상세 조회 응답
 */
export interface GetActStopDetailResponse {
    status: number;
    result: ActStopDetail;
}

/**
 * 활동 중지 목록 수정 파라미터
 */
export interface UpdateActStopListParams {
    updateList: Array<{
        expDropReqSeq?: number;
        [key: string]: any;
    }>;
}

/**
 * 활동 중지 엑셀 다운로드 파라미터
 */
export interface DownExcelActStopListParams {
    nm?: string;                // 성명 검색어
    unit?: string;              // 소속 검색어
    orderBy?: string;           // 정렬 기준
    orderDir?: 'ASC' | 'DESC';  // 정렬 방향
}

// ============================================================================
// Types & Interfaces - 출장신청 수요조사 활동
// ============================================================================

export interface DemandSurveyActMng {
    activityId: string;
    expertName?: string;
    surveyTitle: string;
    activityDate?: string;
    status?: string;
    regDate: string;
    modDate?: string;
}

// ============================================================================
// Types & Interfaces - 출장 변경 신청
// ============================================================================

export interface TripChangeApplication {
    changeId: string;
    tripId: string;
    expertName?: string;
    changeReason: string;
    originalDate?: string;
    changedDate?: string;
    status?: string;
    regDate: string;
    modDate?: string;
}

// ============================================================================
// Types & Interfaces - 분기별 수요조사 일정 관리
// ============================================================================

export interface DemandSurveyScheduleMng {
    scheduleId: string;
    year: string;
    quarter: string;
    startDate: string;
    endDate: string;
    scheduleTitle?: string;
    status?: string;
    regDate: string;
    modDate?: string;
}

// ============================================================================
// Types & Interfaces - 수임 실적
// ============================================================================

export interface MandatoryPerformance {
    performanceId: string;
    expertName?: string;
    projectTitle: string;
    projectType?: string;
    performanceYear?: string;
    achievementRate?: number;
    regDate: string;
    modDate?: string;
}

// ============================================================================
// Types & Interfaces - 연간 활동 계획서
// ============================================================================

export interface AnnualActivityPlan {
    planId: string;
    expertName?: string;
    planYear: string;
    planTitle: string;
    planContent?: string;
    status?: string;
    regDate: string;
    modDate?: string;
}

// ============================================================================
// API Functions
// ============================================================================

export const useIseAdditionalActivitiesApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/standardExpertAct';

    // ========================================================================
    // 출장 경비 신청
    // ========================================================================

    /**
     * 출장 경비 신청 목록 조회
     * GET /api/v1/ISE/cms/standardExpertAct/tripExpensesApplication/GetTripExpensesApplicationList
     * 
     * @param params - 검색 및 정렬 파라미터 (dmdReshNm, metgNm, metgPlac, nm, sortField, sortDirection, page, size)
     */
    const getTripExpensesApplicationList = async (params?: GetTripExpensesApplicationListParams) => {
        const endpoint = `${BASE_URL}/tripExpensesApplication/GetTripExpensesApplicationList`;
        
        console.log('📋 [getTripExpensesApplicationList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetTripExpensesApplicationListResponse>(endpoint, { params });
        
        console.log('✅ [getTripExpensesApplicationList] 응답 받음:', response.data);

        return response.data.result.tripExpensesApplicationList;
    };

    /**
     * 출장 경비 신청 상세 조회
     * GET /api/v1/ISE/cms/standardExpertAct/tripExpensesApplication/GetTripExpensesApplicationDetail
     * 
     * @param params - stndMetgEntEpnReqSeq (국제표준화회의 참가 경비 신청서 시퀀스) - required
     */
    const getTripExpensesApplicationDetail = async (params: GetTripExpensesApplicationDetailParams) => {
        const endpoint = `${BASE_URL}/tripExpensesApplication/GetTripExpensesApplicationDetail`;
        
        console.log('🔍 [getTripExpensesApplicationDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, { params });
        
        console.log('✅ [getTripExpensesApplicationDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 출장 경비 신청 목록 수정
     * PUT /api/v1/ISE/cms/standardExpertAct/tripExpensesApplication/UpdateTripExpensesApplicationList
     * 
     * @param params - updateList (array[object]) - query parameter로 전송
     * @returns { resultMsg: string }
     */
    const updateTripExpensesApplicationList = async (params: UpdateTripExpensesApplicationListParams) => {
        const endpoint = `${BASE_URL}/tripExpensesApplication/UpdateTripExpensesApplicationList`;
        
        console.log('✏️ [updateTripExpensesApplicationList] 요청 시작:', {
            endpoint,
            params,
        });

        // PUT이지만 query parameter로 전송
        const response = await axios.put<UpdateTripExpensesApplicationListResponse>(
            endpoint,
            null,
            { params }
        );
        
        console.log('✅ [updateTripExpensesApplicationList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 출장 경비 신청 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/standardExpertAct/tripExpensesApplication/DownExcelTripExpensesApplicationList
     * 
     * @param params - 검색 및 정렬 파라미터 (dmdReshNm, metgNm, metgPlac, nm, sortField, sortDirection)
     */
    const downExcelTripExpensesApplicationList = async (params?: DownExcelTripExpensesApplicationListParams) => {
        const endpoint = `${BASE_URL}/tripExpensesApplication/DownExcelTripExpensesApplicationList`;
        
        console.log('📥 [downExcelTripExpensesApplicationList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, { 
            params,
            responseType: 'blob' 
        });
        
        console.log('✅ [downExcelTripExpensesApplicationList] 응답 받음');

        return response.data;
    };

    // ========================================================================
    // 활동 결과 보고
    // ========================================================================

    /**
     * 활동 결과 보고 목록 조회
     * GET /api/v1/ISE/cms/standardExpertAct/actResultReport/GetActResultReportList
     * 
     * @param params - 검색 및 정렬 파라미터 (dmdReshNm, metgNm, metgPlac, nm, sortField, sortDirection, page, size)
     * @returns actResultReportList (Spring Data Page 객체)
     */
    const getActResultReportList = async (params?: GetActResultReportListParams) => {
        const endpoint = `${BASE_URL}/actResultReport/GetActResultReportList`;
        
        console.log('📋 [getActResultReportList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetActResultReportListResponse>(endpoint, { params });
        
        console.log('✅ [getActResultReportList] 응답 받음:', response.data);

        return response.data.result.actResultReportList;
    };

    /**
     * 활동 결과 보고 상세 조회
     * GET /api/v1/ISE/cms/standardExpertAct/actResultReport/GetActResultReportDetail
     * 
     * @param params - stndMetgEntReltRptSeq (국제표준화회의 참가 결과 보고서 시퀀스) - required
     * @returns ActResultReportDetail
     */
    const getActResultReportDetail = async (params: GetActResultReportDetailParams) => {
        const endpoint = `${BASE_URL}/actResultReport/GetActResultReportDetail`;
        
        console.log('🔍 [getActResultReportDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetActResultReportDetailResponse>(endpoint, { params });
        
        console.log('✅ [getActResultReportDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 활동 결과 보고 엑셀 다운로드
     * GET /api/v1/ISE/cms/standardExpertAct/actResultReport/DownExcelActResultReportList
     * 
     * @param params - 검색 및 정렬 파라미터 (dmdReshNm, metgNm, metgPlac, nm, sortField, sortDirection)
     */
    const downExcelActResultReportList = async (params?: DownExcelActResultReportListParams) => {
        const endpoint = `${BASE_URL}/actResultReport/DownExcelActResultReportList`;
        
        console.log('📥 [downExcelActResultReportList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, { 
            params,
            responseType: 'blob' 
        });
        
        console.log('✅ [downExcelActResultReportList] 응답 받음');

        return response.data;
    };

    // ========================================================================
    // 활동 중지
    // ========================================================================

    /**
     * 활동 중지 목록 조회
     * GET /api/v1/ISE/cms/standardExpertAct/actStop/GetActStopList
     * 
     * @param params - 검색 및 정렬 파라미터 (nm, unit, orderBy, orderDir, page, size)
     * @returns actStopList (Spring Data Page 객체)
     */
    const getActStopList = async (params?: GetActStopListParams) => {
        const endpoint = `${BASE_URL}/actStop/GetActStopList`;
        
        console.log('📋 [getActStopList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetActStopListResponse>(endpoint, { params });
        
        console.log('✅ [getActStopList] 응답 받음:', response.data);

        return response.data.result.actStopList;
    };

    /**
     * 활동 중지 상세 조회
     * GET /api/v1/ISE/cms/standardExpertAct/actStop/GetActStopDetail
     * 
     * @param params - expDropReqSeq (전문가 탈퇴신청서 시퀀스) - required
     * @returns ActStopDetail
     */
    const getActStopDetail = async (params: GetActStopDetailParams) => {
        const endpoint = `${BASE_URL}/actStop/GetActStopDetail`;
        
        console.log('🔍 [getActStopDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetActStopDetailResponse>(endpoint, { params });
        
        console.log('✅ [getActStopDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 활동 중지 목록 수정
     * PUT /api/v1/ISE/cms/standardExpertAct/actStop/UpdateActStopList
     * 
     * @param params - updateList (array[object]) - query parameter로 전송
     */
    const updateActStopList = async (params: UpdateActStopListParams) => {
        const endpoint = `${BASE_URL}/actStop/UpdateActStopList`;
        
        console.log('✏️ [updateActStopList] 요청 시작:', {
            endpoint,
            params,
        });

        // PUT이지만 query parameter로 전송
        const response = await axios.put(endpoint, null, { params });
        
        console.log('✅ [updateActStopList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 활동 중지 엑셀 다운로드
     * GET /api/v1/ISE/cms/standardExpertAct/actStop/DownExcelActStopList
     * 
     * @param params - 검색 및 정렬 파라미터 (nm, unit, orderBy, orderDir)
     */
    const downExcelActStopList = async (params?: DownExcelActStopListParams) => {
        const endpoint = `${BASE_URL}/actStop/DownExcelActStopList`;
        
        console.log('📥 [downExcelActStopList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, { 
            params,
            responseType: 'blob' 
        });
        
        console.log('✅ [downExcelActStopList] 응답 받음');

        return response.data;
    };

    // ========================================================================
    // 출장신청 수요조사 활동
    // ========================================================================

    const getDemandSurveyActMngList = async (params?: any) => {
        const endpoint = `${BASE_URL}/demandSurveyActMng/GetDemandSurveyActMngList`;
        const response = await axios.get(endpoint, { params });
        return response.data.result;
    };

    const getDemandSurveyActMngDetail = async (activityId: string) => {
        const endpoint = `${BASE_URL}/demandSurveyActMng/GetDemandSurveyActMngDetail`;
        const response = await axios.get(endpoint, { params: { activityId } });
        return response.data.result;
    };

    const updateDemandSurveyActMngList = async (params: any) => {
        const endpoint = `${BASE_URL}/demandSurveyActMng/UpdateDemandSurveyActMngList`;
        const response = await axios.put(endpoint, params);
        return response.data.result;
    };

    const downExcelDemandSurveyActMngList = async () => {
        const endpoint = `${BASE_URL}/demandSurveyActMng/DownExcelDemandSurveyActMngList`;
        const response = await axios.get(endpoint, { responseType: 'blob' });
        return response.data;
    };

    // ========================================================================
    // 출장 변경 신청
    // ========================================================================

    const getTripChangeApplicationList = async (params?: any) => {
        const endpoint = `${BASE_URL}/tripChangeApplication/GetTripChangeApplicationList`;
        const response = await axios.get(endpoint, { params });
        return response.data.result;
    };

    const getTripChangeApplicationDetail = async (changeId: string) => {
        const endpoint = `${BASE_URL}/tripChangeApplication/GetTripChangeApplicationDetail`;
        const response = await axios.get(endpoint, { params: { changeId } });
        return response.data.result;
    };

    const updateTripChangeApplicationList = async (params: any) => {
        const endpoint = `${BASE_URL}/tripChangeApplication/UpdateTripChangeApplicationList`;
        const response = await axios.put(endpoint, params);
        return response.data.result;
    };

    // ========================================================================
    // 분기별 수요조사 일정 관리
    // ========================================================================

    const getDemandSurveyScheduleMngList = async (params?: any) => {
        const endpoint = `${BASE_URL}/demandSurveyScheduleMng/GetDemandSurveyScheduleMngList`;
        const response = await axios.get(endpoint, { params });
        return response.data.result;
    };

    const getDemandSurveyScheduleMngDetail = async (scheduleId: string) => {
        const endpoint = `${BASE_URL}/demandSurveyScheduleMng/GetDemandSurveyScheduleMngDetail`;
        const response = await axios.get(endpoint, { params: { scheduleId } });
        return response.data.result;
    };

    const insertDemandSurveyScheduleMng = async (params: any) => {
        const endpoint = `${BASE_URL}/demandSurveyScheduleMng/InsertDemandSurveyScheduleMng`;
        const response = await axios.post(endpoint, params);
        return response.data.result;
    };

    const updateDemandSurveyScheduleMng = async (params: any) => {
        const endpoint = `${BASE_URL}/demandSurveyScheduleMng/UpdateDemandSurveyScheduleMng`;
        const response = await axios.put(endpoint, params);
        return response.data.result;
    };

    const deleteDemandSurveyScheduleMngList = async (scheduleId: string) => {
        const endpoint = `${BASE_URL}/demandSurveyScheduleMng/DeleteDemandSurveyScheduleMngList`;
        const response = await axios.delete(endpoint, { params: { scheduleId } });
        return response.data.result;
    };

    const downExcelDemandSurveyScheduleMngList = async () => {
        const endpoint = `${BASE_URL}/demandSurveyScheduleMng/DownExcelDemandSurveyScheduleMngList`;
        const response = await axios.get(endpoint, { responseType: 'blob' });
        return response.data;
    };

    // ========================================================================
    // 수임 실적
    // ========================================================================

    const getMandatoryPerformanceList = async (params?: any) => {
        const endpoint = `${BASE_URL}/mandatoryPerformance/GetMandatoryPerformanceList`;
        const response = await axios.get(endpoint, { params });
        return response.data.result;
    };

    const getMandatoryPerformanceDetail = async (performanceId: string) => {
        const endpoint = `${BASE_URL}/mandatoryPerformance/GetMandatoryPerformanceDetail`;
        const response = await axios.get(endpoint, { params: { performanceId } });
        return response.data.result;
    };

    const updateMandatoryPerformanceList = async (params: any) => {
        const endpoint = `${BASE_URL}/mandatoryPerformance/UpdateMandatoryPerformanceList`;
        const response = await axios.put(endpoint, params);
        return response.data.result;
    };

    const downExcelMandatoryPerformanceList = async () => {
        const endpoint = `${BASE_URL}/mandatoryPerformance/DownExcelMandatoryPerformanceList`;
        const response = await axios.get(endpoint, { responseType: 'blob' });
        return response.data;
    };

    // ========================================================================
    // 연간 활동 계획서
    // ========================================================================

    const getAnnualActivityPlanList = async (params?: any) => {
        const endpoint = `${BASE_URL}/annualActivityPlan/GetAnnualActivityPlanList`;
        const response = await axios.get(endpoint, { params });
        return response.data.result;
    };

    const getAnnualActivityPlanDetail = async (planId: string) => {
        const endpoint = `${BASE_URL}/annualActivityPlan/GetAnnualActivityPlanDetail`;
        const response = await axios.get(endpoint, { params: { planId } });
        return response.data.result;
    };

    return {
        // 출장 경비 신청
        getTripExpensesApplicationList,
        getTripExpensesApplicationDetail,
        updateTripExpensesApplicationList,
        downExcelTripExpensesApplicationList,
        // 활동 결과 보고
        getActResultReportList,
        getActResultReportDetail,
        downExcelActResultReportList,
        // 활동 중지
        getActStopList,
        getActStopDetail,
        updateActStopList,
        downExcelActStopList,
        // 출장신청 수요조사 활동
        getDemandSurveyActMngList,
        getDemandSurveyActMngDetail,
        updateDemandSurveyActMngList,
        downExcelDemandSurveyActMngList,
        // 출장 변경 신청
        getTripChangeApplicationList,
        getTripChangeApplicationDetail,
        updateTripChangeApplicationList,
        // 분기별 수요조사 일정 관리
        getDemandSurveyScheduleMngList,
        getDemandSurveyScheduleMngDetail,
        insertDemandSurveyScheduleMng,
        updateDemandSurveyScheduleMng,
        deleteDemandSurveyScheduleMngList,
        downExcelDemandSurveyScheduleMngList,
        // 수임 실적
        getMandatoryPerformanceList,
        getMandatoryPerformanceDetail,
        updateMandatoryPerformanceList,
        downExcelMandatoryPerformanceList,
        // 연간 활동 계획서
        getAnnualActivityPlanList,
        getAnnualActivityPlanDetail,
    };
};

