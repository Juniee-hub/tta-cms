'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 표준화 전문가 활동 API
 * 
 * 전문가 소속기간 관리 및 연간 접수기간 설정
 * 출장 변경 신청 관리
 * 활동 결과 보고
 * 수임 실적
 * 활동 중지
 * 멘토링 계획 관리
 */

// ============================================================================
// Types & Interfaces - 출장 변경 신청 관리
// ============================================================================

/**
 * 출장 변경 신청 목록 조회 파라미터
 */
export interface GetTripChangeApplicationListParams {
    dmdReshNm?: string;     // 수요조사명 검색어
    metgNm?: string;        // 회의명 검색어
    metgPlac?: string;      // 회의 장소 검색어
    nm?: string;            // 성명 검색어
    sortField?: string;     // 정렬 컬럼 (DMD_RESH_NM, REG_DD)
    sortDirection?: 'ASC' | 'DESC';  // 정렬 방향
    page?: number;          // Zero-based page index (0..N)
    size?: number;          // The size of the page to be returned
    sort?: string[];        // Sorting criteria
}

/**
 * 출장 변경 신청 정보 (목록용)
 */
export interface TripChangeApplicationInfo {
    seq: number;                        // 출장일정 변경, 철회 신청서 시퀀스
    expSeq: number;                     // 전문가 시퀀스
    frmSeq?: number;                    // 양식 시퀀스
    reqStu?: string;                    // 요청 상태
    nm: string;                         // 성명
    unit?: string;                      // 소속
    dmdReshNm?: string;                 // 수요조사명
    dmdReshSsnSeq?: number;             // 수요조사 시퀀스
    metgNm?: string;                    // 회의명
    metgPlac?: string;                  // 회의 장소
    perdDd1?: string;                   // 출장 기간 시작일 (ISO 8601)
    perdDd2?: string;                   // 출장 기간 종료일 (ISO 8601)
    metgPerdDd1?: string;               // 회의 기간 시작일 (ISO 8601)
    metgPerdDd2?: string;               // 회의 기간 종료일 (ISO 8601)
    uptBefDd1?: string;                 // 변경 전 시작일 (ISO 8601)
    uptBefDd2?: string;                 // 변경 전 종료일 (ISO 8601)
    uptAftDd1?: string;                 // 변경 후 시작일 (ISO 8601)
    uptAftDd2?: string;                 // 변경 후 종료일 (ISO 8601)
    schdStu: string;                    // 일정 상태 (01: 대기, 02: 승인, 03: 반려)
    stndMetgEntEpnReqSeq?: number;      // 표준화 회의 참가 경비 요청서 시퀀스
    interStndMetgActPlanSeq?: number;   // 국제 표준화 회의 활동 계획 시퀀스
    regDd?: string;                     // 등록일 (ISO 8601)
    uptDd?: string;                     // 수정일 (ISO 8601)
}

/**
 * 출장 변경 신청 목록 조회 응답
 */
export interface GetTripChangeApplicationListResponse {
    status: number;
    result: {
        tripChangeApplicationList: {
            content: TripChangeApplicationInfo[];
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
 * 출장 변경 신청 상세 조회 파라미터
 */
export interface GetTripChangeApplicationDetailParams {
    seq: string;  // 출장일정 변경, 철회 신청서 시퀀스 (required)
}

/**
 * 출장 변경 신청 상세 정보
 */
export interface TripChangeApplicationDetail {
    seq: number;                        // 출장일정 변경, 철회 신청서 시퀀스
    expSeq: number;                     // 전문가 시퀀스
    frmSeq: number;                     // 양식 시퀀스
    reqStu: string;                     // 요청 상태
    nm: string;                         // 성명
    unit: string;                       // 소속
    pstn: string;                       // 직급
    rank: string;                       // 직책
    telNum: string;                     // 전화번호
    eml: string;                        // 이메일
    entMetgNm: string;                  // 참가 회의명
    uptBefDd1: string;                  // 변경 전 시작일 (ISO 8601)
    uptBefDd2: string;                  // 변경 전 종료일 (ISO 8601)
    uptAftDd1: string;                  // 변경 후 시작일 (ISO 8601)
    uptAftDd2: string;                  // 변경 후 종료일 (ISO 8601)
    uptBefAtkt: string;                 // 변경 전 항공권
    uptBefAtktCnlComs: number;          // 변경 전 항공권 취소 수수료
    uptBefAtktUptComs: number;          // 변경 전 항공권 변경 수수료
    uptBefAtktHdlComs: number;          // 변경 전 항공권 처리 수수료
    uptBefIsureEpn: number;             // 변경 전 보험료
    uptBefStayEpn: number;              // 변경 전 숙박비
    uptAftAtkt: string;                 // 변경 후 항공권
    uptAftAtktCnlComs: number;          // 변경 후 항공권 취소 수수료
    uptAftAtktUptComs: number;          // 변경 후 항공권 변경 수수료
    uptAftAtktHdlComs: number;          // 변경 후 항공권 처리 수수료
    uptAftIsureEpn: number;             // 변경 후 보험료
    uptAftStayEpn: number;              // 변경 후 숙박비
    reqDd: string;                      // 요청일 (ISO 8601)
    reqNmSign: string;                  // 요청자 서명/이름
    stndMetgEntEpnReqSeq: number;       // 표준화 회의 참가 경비 요청서 시퀀스
    schdStu: string;                    // 일정 상태 (01: 대기, 02: 승인, 03: 반려)
    fileId: string | null;              // 파일 ID
}

/**
 * 출장 변경 신청 상세 조회 응답
 */
export interface GetTripChangeApplicationDetailResponse {
    status: number;
    result: TripChangeApplicationDetail;
}

/**
 * 출장 변경 신청 목록 수정 아이템
 */
export interface TripChangeApplicationUpdateItem {
    schdStu: string;  // 일정 상태 (01: 대기, 02: 승인, 03: 반려)
    seq: string;      // 출장일정 변경, 철회 신청서 시퀀스
}

/**
 * 출장 변경 신청 목록 수정 파라미터
 */
export interface UpdateTripChangeApplicationListParams {
    updateList: TripChangeApplicationUpdateItem[];  // 수정 대상 목록 (required)
}

/**
 * 출장 변경 신청 목록 수정 응답
 */
export interface UpdateTripChangeApplicationListResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

// ============================================================================
// Types & Interfaces - 활동 결과 보고
// ============================================================================

/**
 * 활동 결과 보고 목록 조회 파라미터
 */
export interface GetActResultReportListParams {
    dmdReshNm?: string;     // 수요조사명 검색어
    metgNm?: string;        // 회의명 검색어
    metgPlac?: string;      // 회의 장소 검색어
    nm?: string;            // 성명 검색어
    sortField?: string;     // 정렬 컬럼 (DMD_RESH_NM, REG_DD)
    sortDirection?: 'ASC' | 'DESC';  // 정렬 방향
    page?: number;          // Zero-based page index (0..N)
    size?: number;          // The size of the page to be returned
    sort?: string[];        // Sorting criteria
}

/**
 * 활동 결과 보고 정보 (목록용)
 */
export interface ActResultReportInfo {
    stndMetgEntReltRptSeq: number;  // 국제표준화회의 참가 결과 보고서 시퀀스
    dmdReshNm?: string;             // 수요조사명
    dmdReshSsnSeq?: number;         // 수요조사 시퀀스
    perdDd1?: string;               // 출장 기간 시작일 (ISO 8601)
    perdDd2?: string;               // 출장 기간 종료일 (ISO 8601)
    metgNm?: string;                // 회의명
    metgPerdDd1?: string;           // 회의 기간 시작일 (ISO 8601)
    metgPerdDd2?: string;           // 회의 기간 종료일 (ISO 8601)
    metgPlac?: string;              // 회의 장소
    stu: string;                    // 상태 (01: 대기, 02: 승인, 03: 반려)
    nm: string;                     // 성명
    expSeq: number;                 // 전문가 시퀀스
    regDd?: string;                 // 등록일 (ISO 8601)
    uptDd?: string;                 // 수정일 (ISO 8601)
    stndMetgEntEpnReqSeq?: number;  // 표준화 회의 참가 경비 요청서 시퀀스
    interStndMetgActPlanSeq?: number; // 국제 표준화 회의 활동 계획 시퀀스
}

/**
 * 활동 결과 보고 목록 조회 응답
 */
export interface GetActResultReportListResponse {
    status: number;
    result: {
        actResultReportList: {
            content: ActResultReportInfo[];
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
 * 활동 결과 보고 상세 조회 파라미터
 */
export interface GetActResultReportDetailParams {
    stndMetgEntReltRptSeq: string;  // 국제표준화회의 참가 결과 보고서 시퀀스 (required)
}

/**
 * 활동 결과 보고 상세 정보
 */
export interface ActResultReportDetail {
    stndMetgEntReltRptSeq: number;  // 국제표준화회의 참가 결과 보고서 시퀀스
    unit: string;                   // 소속
    pstn: string;                   // 직위
    nm: string;                     // 성명
    telNum: string;                 // 전화번호
    cdNm: string;                   // 코드명 (사실표준화 등)
    orgNm: string;                  // 기관명
    metgNm: string;                 // 회의명
    metgPerdDd1: string;            // 회의 기간 시작일 (ISO 8601)
    metgPerdDd2: string;            // 회의 기간 종료일 (ISO 8601)
    entType: string;                // 참가 유형 (대면, 비대면 등)
    accoHold: string;               // 계좌 소유자
    bankNm: string;                 // 은행명
    accoNum: string;                // 계좌번호
    reqDd: string;                  // 요청일 (ISO 8601)
    reqNmSign: string;              // 요청자 서명/이름
    stndMetgEntEpnReqSeq: number;   // 표준화 회의 참가 경비 요청서 시퀀스
    reqUnitOrgChf: string;          // 요청 기관 책임자
    expSeq: number;                 // 전문가 시퀀스
    regPay?: number;                // 등록비
    accoOwer?: string;              // 예금주
    fileId?: number | null;         // 파일 ID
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
    sortField?: string;     // 정렬 컬럼 (DMD_RESH_NM, REG_DD)
    sortDirection?: 'ASC' | 'DESC';  // 정렬 방향
}

// ============================================================================
// Types & Interfaces - 수임 실적
// ============================================================================

/**
 * 수임 실적 목록 조회 파라미터
 */
export interface GetMandatoryPerformanceListParams {
    stndOrgFileter?: string;        // 표준화 기구 필터 (01:공식, 02:사실, 03:기타)
    metgNm?: string;                // 회의명
    nm?: string;                    // 이름
    orderBy?: string;               // 정렬 컬럼 (METG_NM, NM)
    orderDir?: 'ASC' | 'DESC';      // 정렬 방향
    page?: number;                  // Zero-based page index (0..N)
    size?: number;                  // The size of the page to be returned
    sort?: string[];                // Sorting criteria
}

/**
 * 수임 실적 정보 (목록용)
 */
export interface MandatoryPerformanceInfo {
    seq: number;                    // 수임실적 일련번호
    actPerdDd1?: string;            // 활동 기간 시작일 (ISO 8601)
    actPerdDd2?: string;            // 활동 기간 종료일 (ISO 8601)
    stndOrgNm?: string | null;      // 표준화 기구명
    metgNm?: string;                // 회의명
    pstn?: string;                  // 직책
    reptStndAct?: string;           // 대표 표준화 활동
    expSeq?: number;                // 전문가 시퀀스
    actCarrCmanAptReltSeq?: number; // 활동 경력 위촉 관계 시퀀스
    prfData?: number;               // 증빙 데이터
    stu?: string;                   // 상태 (01: 대기, 02: 승인, 03: 반려)
    apprDd?: string | null;         // 승인일 (ISO 8601)
    regNm?: string | null;          // 등록자명
    regDd?: string;                 // 등록일 (ISO 8601)
    uptNm?: string | null;          // 수정자명
    uptDd?: string;                 // 수정일 (ISO 8601)
}

/**
 * 수임 실적 목록 조회 응답
 */
export interface GetMandatoryPerformanceListResponse {
    status: number;
    result: {
        mandatoryPerformanceList: {
            content: MandatoryPerformanceInfo[];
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
 * 수임 실적 상세 조회 파라미터
 */
export interface GetMandatoryPerformanceDetailParams {
    seq: string;  // 수임실적 일련번호 (required)
}

/**
 * 수임 실적 상세 정보
 */
export interface MandatoryPerformanceDetail {
    seq: number;                    // 수임실적 일련번호
    actPerdDd1: string;             // 활동 기간 시작일 (ISO 8601)
    actPerdDd2: string;             // 활동 기간 종료일 (ISO 8601)
    stndOrgNm: string | null;       // 표준화 기구명
    metgNm: string;                 // 회의명
    pstn: string;                   // 직책
    reptStndAct: string;            // 대표 표준화 활동
    expSeq: number;                 // 전문가 시퀀스
    actCarrCmanAptReltSeq: number;  // 활동 경력 위촉 관계 시퀀스
    prfData: number;                // 증빙 데이터
    stu: string;                    // 상태 (01: 대기, 02: 승인, 03: 반려)
    apprDd: string | null;          // 승인일 (ISO 8601)
    regNm: string | null;           // 등록자명
    regDd: string;                  // 등록일 (ISO 8601)
    uptNm: string | null;           // 수정자명
    uptDd: string;                  // 수정일 (ISO 8601)
}

/**
 * 수임 실적 상세 조회 응답
 */
export interface GetMandatoryPerformanceDetailResponse {
    status: number;
    result: MandatoryPerformanceDetail;
}

/**
 * 수임 실적 목록 엑셀 다운로드 파라미터
 */
export interface DownExcelMandatoryPerformanceListParams {
    stndOrgFileter?: string;        // 표준화 기구 필터 (01:공식, 02:사실, 03:기타)
    metgNm?: string;                // 회의명
    nm?: string;                    // 이름
    orderBy?: string;               // 정렬 컬럼 (METG_NM, NM)
    orderDir?: 'ASC' | 'DESC';      // 정렬 방향
}

/**
 * 수임 실적 목록 수정 아이템
 */
export interface MandatoryPerformanceUpdateItem {
    stu: string;             // 상태 (01: 대기, 02: 승인, 03: 반려)
    seq: number;             // 수임실적 일련번호
    apprDd?: string | null;  // 승인일 (ISO 8601) - 승인 시 필수
}

/**
 * 수임 실적 목록 수정 파라미터
 */
export interface UpdateMandatoryPerformanceListParams {
    updateList: MandatoryPerformanceUpdateItem[];  // 수정 대상 목록 (required)
}

/**
 * 수임 실적 목록 수정 응답
 */
export interface UpdateMandatoryPerformanceListResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

// ============================================================================
// Types & Interfaces - 활동 중지
// ============================================================================

/**
 * 활동 중지 목록 조회 파라미터
 */
export interface GetActStopListParams {
    nm?: string;                    // 성명
    unit?: string;                  // 소속
    orderBy?: string;               // 정렬 기준 (REG_DD 등)
    orderDir?: 'ASC' | 'DESC';      // 정렬 방향
    page?: number;                  // Zero-based page index (0..N)
    size?: number;                  // The size of the page to be returned
    sort?: string[];                // Sorting criteria
}

/**
 * 활동 중지 정보 (목록용)
 */
export interface ActStopInfo {
    expDropReqSeq: number;          // 전문가 탈퇴신청서 시퀀스
    frmSeq?: number;                // 양식 시퀀스
    nm: string;                     // 성명
    pstn?: string;                  // 직급
    unit?: string;                  // 소속
    eml?: string;                   // 이메일
    stu?: string;                   // 상태 (신청, 승인, 반려 등)
    regDd?: string;                 // 등록일 (ISO 8601)
    apprDd?: string | null;         // 승인일 (ISO 8601)
}

/**
 * 활동 중지 목록 조회 응답
 */
export interface GetActStopListResponse {
    status: number;
    result: {
        actStopList: {
            content: ActStopInfo[];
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
 * 활동 중지 상세 조회 파라미터
 */
export interface GetActStopDetailParams {
    expDropReqSeq: string;  // 전문가 탈퇴신청서 시퀀스 (required)
}

/**
 * 활동 중지 상세 정보
 */
export interface ActStopDetail {
    expDropReqSeq: number;          // 전문가 탈퇴신청서 시퀀스
    nm: string;                     // 성명
    unit: string;                   // 소속
    telNum: string | null;          // 전화번호
    eml: string;                    // 이메일
    pstn: string;                   // 직급
    actStopResn: string;            // 활동 중지 사유
    reqDd: string;                  // 요청일 (ISO 8601)
    reqNmSign: string;              // 요청자 서명/이름
    reqUnitOrgChf: string;          // 요청 기관 책임자
    regNm: string;                  // 등록자명
    regDd: string;                  // 등록일 (ISO 8601)
    apprDd: string | null;          // 승인일 (ISO 8601)
    stu: string | null;             // 상태
    fileId: string | null;          // 파일 ID
}

/**
 * 활동 중지 상세 조회 응답
 */
export interface GetActStopDetailResponse {
    status: number;
    result: ActStopDetail;
}

/**
 * 활동 중지 목록 엑셀 다운로드 파라미터
 */
export interface DownExcelActStopListParams {
    nm?: string;                    // 성명
    unit?: string;                  // 소속
    orderBy?: string;               // 정렬 기준 (REG_DD 등)
    orderDir?: 'ASC' | 'DESC';      // 정렬 방향
}

/**
 * 활동 중지 목록 수정 아이템
 */
export interface ActStopUpdateItem {
    stu: string;            // 상태
    expDropReqSeq: string;  // 전문가 탈퇴신청서 시퀀스
    apprDd?: string | null; // 승인일 (YYYY-MM-DD HH:mm:ss) - 승인 시 필수
}

/**
 * 활동 중지 목록 수정 파라미터
 */
export interface UpdateActStopListParams {
    actStopList: ActStopUpdateItem[];  // 수정 대상 목록 (required)
}

/**
 * 활동 중지 목록 수정 응답
 */
export interface UpdateActStopListResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

// ============================================================================
// Types & Interfaces - 멘토링 계획 관리
// ============================================================================

/**
 * 계획 목록 조회 파라미터
 */
export interface GetPlanListParams {
    searchCond?: string;            // 검색 조건 (MTOR_NM: 성명, MTRG_DET_AREA: 세부분야, ACTAREA: 대분류, NULL: 전체검색)
    searchText?: string;            // 검색어
    searchGrp?: string;             // 코드 그룹 검색 (26: 멘토링 구분, 27: 대분류, 지원분야)
    searchCd?: string;              // 코드값 필터 01, 02
    orderColumn?: string;           // 정렬 컬럼 (MTOR_NM: 성명, REG_DD: 등록일)
    orderDirection?: 'ASC' | 'DESC'; // 정렬 방향
    searchStndOrg?: string;         // 표준화 기구 검색
    page?: number;                  // Zero-based page index (0..N)
    size?: number;                  // The size of the page to be returned
    sort?: string[];                // Sorting criteria
}

/**
 * 계획 정보 (목록용)
 */
export interface PlanInfo {
    mtrgPlanSeq: number;            // 멘토링 계획 시퀀스
    actarea?: string;               // 활동 영역
    mtrgDetArea?: string | null;    // 멘토링 세부 영역
    stndOrg?: string;               // 표준화 기구
    mtrglv?: string;                // 멘토링 레벨
    mtorNm: string;                 // 멘토 성명
    stu?: string;                   // 상태
    reqDd?: string;                 // 요청일 (ISO 8601)
    tgtPerdDd1?: string;            // 목표 기간 시작일 (ISO 8601)
    tgtPerdDd2?: string;            // 목표 기간 종료일 (ISO 8601)
    regDd?: string;                 // 등록일 (ISO 8601)
    expSeq?: number;                // 전문가 시퀀스
}

/**
 * 계획 목록 조회 응답
 */
export interface GetPlanListResponse {
    status: number;
    result: {
        planList: {
            content: PlanInfo[];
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
 * 계획 상세 조회 파라미터
 */
export interface GetPlanDetailParams {
    mtrgPlanSeq: string;  // 멘토링 계획 시퀀스 (required)
}

/**
 * 계획 상세 정보
 */
export interface PlanDetail {
    mtrgPlanSeq: number;            // 멘토링 계획 시퀀스
    mtrgReqSeq?: number | null;     // 멘토링 요청 시퀀스
    expSeq: number;                 // 전문가 시퀀스
    frmSeq: number;                 // 양식 시퀀스
    mtorNm: string;                 // 멘토 성명
    mtorUnit: string;               // 멘토 소속
    mtorPstn: string;               // 멘토 직위
    mtiNm: string;                  // 멘티 성명
    mtiUnit: string;                // 멘티 소속
    mtiPstn: string;                // 멘티 직위
    mtrgDetArea: string;            // 멘토링 세부 영역
    cdNm: string;                   // 코드명
    stndOrg: string;                // 표준화 기구
    mtrglv: string;                 // 멘토링 레벨
    tgtRelt: string;                // 목표 결과물
    tgtPerdDd1: string;             // 목표 기간 시작일 (ISO 8601)
    tgtPerdDd2: string;             // 목표 기간 종료일 (ISO 8601)
    playPlan: string;               // 실행 계획
    reqDd?: string | null;          // 요청일 (ISO 8601)
    reqNmSign?: string | null;      // 요청자 서명/이름
    stu: string;                    // 상태
    userId?: string | null;         // 사용자 ID
    regDd: string;                  // 등록일 (ISO 8601)
    regNm: string;                  // 등록자명
    uptDd: string;                  // 수정일 (ISO 8601)
    uptNm?: string | null;          // 수정자명
    delYn: 'Y' | 'N';               // 삭제 여부
    mentiUserId?: string | null;    // 멘티 사용자 ID
    fileGrpSeq?: number | null;     // 파일 그룹 시퀀스
}

/**
 * 계획 상세 조회 응답
 */
export interface GetPlanDetailResponse {
    status: number;
    result: PlanDetail;
}

/**
 * 계획 목록 엑셀 다운로드 파라미터
 */
export interface DownExcelPlanListParams {
    searchCond?: string;            // 검색 조건 (MTOR_NM: 성명, MTRG_DET_AREA: 세부분야, ACTAREA: 대분류, NULL: 전체검색)
    searchText?: string;            // 검색어
    searchGrp?: string;             // 코드 그룹 검색 (26: 멘토링 구분, 27: 대분류, 지원분야)
    searchCd?: string;              // 코드값 필터 01, 02
    orderColumn?: string;           // 정렬 컬럼 (MTOR_NM: 성명, REG_DD: 등록일)
    orderDirection?: 'ASC' | 'DESC'; // 정렬 방향
    searchStndOrg?: string;         // 표준화 기구 검색
}

/**
 * 계획 목록 수정 파라미터
 */
export interface UpdatePlanListParams {
    // 구체적인 파라미터는 API 문서에 따라 정의 필요
    [key: string]: any;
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
    keyword?: string;   // 통합 검색어
    reqNm?: string;     // 요청자 이름 검색
    uptBefOrgNm?: string; // 변경 전 소속 기관 검색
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
 * 전문가소속기관 목록 수정 아이템
 */
export interface ExpertsOrganMngUpdateItem {
    expUnitOrgUptReqSeq: number;  // 전문가 소속기관 변경 신청서 시퀀스
    stu: string;                  // 상태 (01: 미승인, 02: 승인, 03: 반려)
    apprDd?: string | null;       // 승인일 (YYYY-MM-DD HH:mm:ss)
}

/**
 * 전문가소속기관 목록 수정 파라미터
 */
export interface UpdateExpertsOrganMngListParams {
    updateList: ExpertsOrganMngUpdateItem[];  // 수정 대상 목록 (required)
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
    const BASE_URL = '/api/v1/ISE/cms/standardExpertAct';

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
     * @param params - updateList (수정 대상 목록 배열) - required
     * @returns { resultMsg: string }
     * 
     * Request Body로 JSON 전송
     */
    const updateExpertsOrganMngList = async (params: UpdateExpertsOrganMngListParams): Promise<UpdateExpertsOrganMngListResponse['result']> => {
        const endpoint = `${BASE_URL}/expertsOrganMng/UpdateExpertsOrganMngList`;

        console.log('✏️ [updateExpertsOrganMngList] 요청 시작:', {
            endpoint,
            body: params,
        });

        // Request Body로 JSON 전송
        const response = await axios({
            method: 'PUT',
            url: endpoint,
            data: params,
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        });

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

    // ========================================================================
    // 출장 변경 신청 관리
    // ========================================================================

    /**
     * 출장 변경 신청 목록 조회
     * GET /api/v1/ISE/cms/standardExpertAct/tripChangeApplication/GetTripChangeApplicationList
     * 
     * @param params - dmdReshNm, metgNm, metgPlac, nm, sortField, sortDirection, page, size, sort
     * @returns tripChangeApplicationList (Spring Data Page 객체)
     */
    const getTripChangeApplicationList = async (params?: GetTripChangeApplicationListParams) => {
        const endpoint = `${BASE_URL}/tripChangeApplication/GetTripChangeApplicationList`;

        console.log('✈️ [getTripChangeApplicationList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetTripChangeApplicationListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getTripChangeApplicationList] 응답 받음:', response.data);

        return response.data.result.tripChangeApplicationList;
    };

    /**
     * 출장 변경 신청 상세 조회
     * GET /api/v1/ISE/cms/standardExpertAct/tripChangeApplication/GetTripChangeApplicationDetail
     * 
     * @param params - seq (출장일정 변경, 철회 신청서 시퀀스) - required
     * @returns TripChangeApplicationDetail
     */
    const getTripChangeApplicationDetail = async (params: GetTripChangeApplicationDetailParams): Promise<TripChangeApplicationDetail> => {
        const endpoint = `${BASE_URL}/tripChangeApplication/GetTripChangeApplicationDetail`;

        console.log('🔍 [getTripChangeApplicationDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetTripChangeApplicationDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getTripChangeApplicationDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 출장 변경 신청 목록 수정
     * PUT /api/v1/ISE/cms/standardExpertAct/tripChangeApplication/UpdateTripChangeApplicationList
     * 
     * @param params - updateList (수정 대상 목록 - schdStu, seq 배열) - required
     * @returns { resultMsg: string }
     * 
     * PUT이지만 Query Parameters로 전송됨
     * updateList는 JSON string으로 인코딩되어 전송됨
     */
    const updateTripChangeApplicationList = async (params: UpdateTripChangeApplicationListParams): Promise<UpdateTripChangeApplicationListResponse['result']> => {
        const endpoint = `${BASE_URL}/tripChangeApplication/UpdateTripChangeApplicationList`;

        console.log('✏️ [updateTripChangeApplicationList] 요청 시작:', {
            endpoint,
            params,
        });

        // updateList를 JSON string으로 변환하여 query parameter로 전송
        const queryParams = {
            updateList: JSON.stringify(params.updateList)
        };

        const response = await axios.put<UpdateTripChangeApplicationListResponse>(
            endpoint,
            null,
            { params: queryParams }
        );

        console.log('✅ [updateTripChangeApplicationList] 응답 받음:', response.data);

        return response.data.result;
    };

    // ========================================================================
    // 활동 결과 보고
    // ========================================================================

    /**
     * 활동 결과 보고 목록 조회
     * GET /api/v1/ISE/cms/standardExpertAct/actResultReport/GetActResultReportList
     * 
     * @param params - dmdReshNm, metgNm, metgPlac, nm, sortField, sortDirection, page, size, sort
     * @returns actResultReportList (Spring Data Page 객체)
     */
    const getActResultReportList = async (params?: GetActResultReportListParams) => {
        const endpoint = `${BASE_URL}/actResultReport/GetActResultReportList`;

        console.log('📊 [getActResultReportList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetActResultReportListResponse>(endpoint, {
            params,
        });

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
    const getActResultReportDetail = async (params: GetActResultReportDetailParams): Promise<ActResultReportDetail> => {
        const endpoint = `${BASE_URL}/actResultReport/GetActResultReportDetail`;

        console.log('🔍 [getActResultReportDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetActResultReportDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getActResultReportDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 활동 결과 보고 엑셀 다운로드
     * GET /api/v1/ISE/cms/standardExpertAct/actResultReport/DownExcelActResultReportList
     * 
     * @param params - dmdReshNm, metgNm, metgPlac, nm, sortField, sortDirection
     * @returns Blob (엑셀 파일)
     */
    const downExcelActResultReportList = async (params?: DownExcelActResultReportListParams): Promise<Blob> => {
        const endpoint = `${BASE_URL}/actResultReport/DownExcelActResultReportList`;

        console.log('📥 [downExcelActResultReportList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, {
            params,
            responseType: 'blob',
        });

        console.log('✅ [downExcelActResultReportList] 응답 받음');

        return response.data;
    };

    // ========================================================================
    // 수임 실적
    // ========================================================================

    /**
     * 수임 실적 목록 조회
     * GET /api/v1/ISE/cms/standardExpertAct/mandatoryPerformance/GetMandatoryPerformanceList
     * 
     * @param params - stndOrgFileter, metgNm, nm, orderBy, orderDir, page, size, sort
     * @returns mandatoryPerformanceList (Spring Data Page 객체)
     */
    const getMandatoryPerformanceList = async (params?: GetMandatoryPerformanceListParams) => {
        const endpoint = `${BASE_URL}/mandatoryPerformance/GetMandatoryPerformanceList`;

        console.log('📋 [getMandatoryPerformanceList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetMandatoryPerformanceListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getMandatoryPerformanceList] 응답 받음:', response.data);

        return response.data.result.mandatoryPerformanceList;
    };

    /**
     * 수임 실적 상세 조회
     * GET /api/v1/ISE/cms/standardExpertAct/mandatoryPerformance/GetMandatoryPerformanceDetail
     * 
     * @param params - seq (수임실적 일련번호) - required
     * @returns MandatoryPerformanceDetail
     */
    const getMandatoryPerformanceDetail = async (params: GetMandatoryPerformanceDetailParams): Promise<MandatoryPerformanceDetail> => {
        const endpoint = `${BASE_URL}/mandatoryPerformance/GetMandatoryPerformanceDetail`;

        console.log('🔍 [getMandatoryPerformanceDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetMandatoryPerformanceDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getMandatoryPerformanceDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 수임 실적 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/standardExpertAct/mandatoryPerformance/DownExcelMandatoryPerformanceList
     * 
     * @param params - stndOrgFileter, metgNm, nm, orderBy, orderDir
     * @returns Blob (엑셀 파일)
     */
    const downExcelMandatoryPerformanceList = async (params?: DownExcelMandatoryPerformanceListParams): Promise<Blob> => {
        const endpoint = `${BASE_URL}/mandatoryPerformance/DownExcelMandatoryPerformanceList`;

        console.log('📥 [downExcelMandatoryPerformanceList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, {
            params,
            responseType: 'blob',
        });

        console.log('✅ [downExcelMandatoryPerformanceList] 응답 받음');

        return response.data;
    };

    /**
     * 수임 실적 목록 수정
     * PUT /api/v1/ISE/cms/standardExpertAct/mandatoryPerformance/UpdateMandatoryPerformanceList
     * 
     * @param params - updateList (수정 대상 목록 - stu, seq, apprDd 배열) - required
     * @returns { resultMsg: string }
     * 
     * Request Body로 JSON 전송
     */
    const updateMandatoryPerformanceList = async (params: UpdateMandatoryPerformanceListParams): Promise<UpdateMandatoryPerformanceListResponse['result']> => {
        const endpoint = `${BASE_URL}/mandatoryPerformance/UpdateMandatoryPerformanceList`;

        console.log('✏️ [updateMandatoryPerformanceList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<UpdateMandatoryPerformanceListResponse>(
            endpoint,
            params,
            {
                headers: {
                    'Content-Type': 'application/json;charset=UTF-8',
                },
            }
        );

        console.log('✅ [updateMandatoryPerformanceList] 응답 받음:', response.data);

        return response.data.result;
    };

    // ========================================================================
    // 활동 중지
    // ========================================================================

    /**
     * 활동 중지 목록 조회
     * GET /api/v1/ISE/cms/standardExpertAct/actStop/GetActStopList
     * 
     * @param params - nm, unit, orderBy, orderDir, page, size, sort
     * @returns actStopList (Spring Data Page 객체)
     */
    const getActStopList = async (params?: GetActStopListParams) => {
        const endpoint = `${BASE_URL}/actStop/GetActStopList`;

        console.log('🛑 [getActStopList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetActStopListResponse>(endpoint, {
            params,
        });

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
    const getActStopDetail = async (params: GetActStopDetailParams): Promise<ActStopDetail> => {
        const endpoint = `${BASE_URL}/actStop/GetActStopDetail`;

        console.log('🔍 [getActStopDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetActStopDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getActStopDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 활동 중지 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/standardExpertAct/actStop/DownExcelActStopList
     * 
     * @param params - nm, unit, orderBy, orderDir
     * @returns Blob (엑셀 파일)
     */
    const downExcelActStopList = async (params?: DownExcelActStopListParams): Promise<Blob> => {
        const endpoint = `${BASE_URL}/actStop/DownExcelActStopList`;

        console.log('📥 [downExcelActStopList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, {
            params,
            responseType: 'blob',
        });

        console.log('✅ [downExcelActStopList] 응답 받음');

        return response.data;
    };

    /**
     * 활동 중지 목록 수정
     * PUT /api/v1/ISE/cms/standardExpertAct/actStop/UpdateActStopList
     * 
     * @param params - actStopList (수정 대상 목록 - stu, expDropReqSeq, apprDd 배열) - required
     * @returns { resultMsg: string }
     * 
     * Request Body로 JSON 전송
     */
    const updateActStopList = async (params: UpdateActStopListParams): Promise<UpdateActStopListResponse['result']> => {
        const endpoint = `${BASE_URL}/actStop/UpdateActStopList`;

        console.log('✏️ [updateActStopList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<UpdateActStopListResponse>(
            endpoint,
            params,
            {
                headers: {
                    'Content-Type': 'application/json;charset=UTF-8',
                },
            }
        );

        console.log('✅ [updateActStopList] 응답 받음:', response.data);

        return response.data.result;
    };

    // ========================================================================
    // 멘토링 계획 관리
    // ========================================================================

    /**
     * 계획 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/planMng/GetPlanList
     * 
     * @param params - searchCond, searchText, searchGrp, searchCd, orderColumn, orderDirection, searchStndOrg, page, size, sort
     * @returns planList (Spring Data Page 객체)
     */
    const getPlanList = async (params?: GetPlanListParams) => {
        const endpoint = '/api/v1/ISE/cms/mentoringMng/planMng/GetPlanList';

        console.log('📋 [getPlanList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetPlanListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getPlanList] 응답 받음:', response.data);

        return response.data.result.planList;
    };

    /**
     * 계획 상세 조회
     * GET /api/v1/ISE/cms/mentoringMng/planMng/GetPlanDetail
     * 
     * @param params - mtrgPlanSeq (멘토링 계획 시퀀스) - required
     * @returns PlanDetail
     */
    const getPlanDetail = async (params: GetPlanDetailParams): Promise<PlanDetail> => {
        const endpoint = '/api/v1/ISE/cms/mentoringMng/planMng/GetPlanDetail';

        console.log('🔍 [getPlanDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetPlanDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getPlanDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 계획 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/mentoringMng/planMng/DownExcelPlanList
     * 
     * @param params - searchCond, searchText, searchGrp, searchCd, orderColumn, orderDirection, searchStndOrg
     * @returns Blob (엑셀 파일)
     */
    const downExcelPlanList = async (params?: DownExcelPlanListParams): Promise<Blob> => {
        const endpoint = '/api/v1/ISE/cms/mentoringMng/planMng/DownExcelPlanList';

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

    /**
     * 계획 목록 수정
     * PUT /api/v1/ISE/cms/mentoringMng/planMng/UpdatePlanList
     * 
     * @param params - 수정 대상 데이터 (API 문서에 따라 정의 필요)
     * @returns { resultMsg: string }
     * 
     * PUT이지만 Query Parameters로 전송될 수 있음 (API 명세 확인 필요)
     */
    const updatePlanList = async (params: UpdatePlanListParams): Promise<UpdatePlanListResponse['result']> => {
        const endpoint = '/api/v1/ISE/cms/mentoringMng/planMng/UpdatePlanList';

        console.log('✏️ [updatePlanList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<UpdatePlanListResponse>(
            endpoint,
            null,
            { params }
        );

        console.log('✅ [updatePlanList] 응답 받음:', response.data);

        return response.data.result;
    };

    return {
        // 출장 변경 신청 관리
        getTripChangeApplicationList,
        getTripChangeApplicationDetail,
        updateTripChangeApplicationList,
        // 전문가 소속기간 관리
        getExpertsOrganMngList,
        getExpertsOrganMngDetail,
        updateExpertsOrganMngList,
        // 연간 접수기간 설정
        getAnnualApplicationPeriod,
        insertAnnualApplicationPeriod,
        // 활동 결과 보고
        getActResultReportList,
        getActResultReportDetail,
        downExcelActResultReportList,
        // 수임 실적
        getMandatoryPerformanceList,
        getMandatoryPerformanceDetail,
        downExcelMandatoryPerformanceList,
        updateMandatoryPerformanceList,
        // 활동 중지
        getActStopList,
        getActStopDetail,
        downExcelActStopList,
        updateActStopList,
        // 멘토링 계획 관리
        getPlanList,
        getPlanDetail,
        downExcelPlanList,
        updatePlanList,
    };
};


