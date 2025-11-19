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
 * 출장 경비 신청 상세 정보
 */
export interface TripExpensesApplicationDetail {
    stndMetgEntEpnReqSeq: number;   // 국제표준화회의 참가 경비 신청서 시퀀스
    nm: string;                      // 성명
    pstn: string;                    // 직위
    unit: string;                    // 소속
    stu?: string;                    // 상태 코드 (01: 미승인, 02: 승인, 03: 반려)
    metgOrg: string;                 // 회의체
    metgNm: string;                  // 회의명
    technologyType: string;          // 기술분야
    metgPerdDd1: string;             // 회의 기간 시작일 (ISO 8601)
    metgPerdDd2: string;             // 회의 기간 종료일 (ISO 8601)
    perdDd1: string;                 // 출장 기간 시작일 (ISO 8601)
    perdDd2: string;                 // 출장 기간 종료일 (ISO 8601)
    metgPlac: string;                // 회의 장소
    fileId?: number;                 // 첨부파일 ID
    personalAccountFileId?: number;  // 개인계좌 지급 신청 파일 ID
    [key: string]: any;              // 기타 필드들
}

/**
 * 출장 경비 신청 상세 조회 응답
 */
export interface GetTripExpensesApplicationDetailResponse {
    status: number;
    result: TripExpensesApplicationDetail;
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
    actStopList: Array<{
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

/**
 * 출장신청 수요조사 활동 목록 항목
 */
export interface DemandSurveyActMng {
    interStndMetgActPlanSeq: number;    // 국제표준화회의 활동계획 일련번호
    expSeq: number;                     // 전문가 시퀀스
    dmdReshSsnSeq: number;              // 수요조사 세션 시퀀스
    nm: string;                         // 전문가명
    metgNm: string;                     // 회의명
    metgPerdDd1: string;                // 회의 시작일 (ISO 8601)
    metgPerdDd2: string;                // 회의 종료일 (ISO 8601)
    metgPlac: string;                   // 회의 장소
    stu: string;                        // 상태
    regDd: string;                      // 등록일 (ISO 8601)
}

/**
 * 기고서 저자 정보
 */
export interface LetterAuthor {
    ahorSeq: number;                    // 저자 시퀀스
    seq: number;                        // 시퀀스
    ahorType: string;                   // 저자 타입 (01: 주저자, 02: 공동저자)
    ahorNm: string;                     // 저자명
    ahorUnit: string;                   // 저자 소속
    ahorOdr: number;                    // 저자 순서
    regDd: string;                      // 등록일 (ISO 8601)
    regNm: string;                      // 등록자명
}

/**
 * 기고서 정보
 */
export interface Letter {
    letterAuthorList: {
        letterAuthorList: LetterAuthor[];
    };
    interStndMetgActPlanSeq: number;    // 국제표준화회의 활동계획 일련번호
    seq: number;                        // 시퀀스
    idocType: string;                   // 문서 타입
    idocNum: string;                    // 문서 번호
    idocNm: string;                     // 문서명
    wrtr: string;                       // 저자
    idocCont: string;                   // 문서 내용
    rlatTaskNm: string;                 // 관련 과제명
    rlatTaskSuppYn: string;             // 관련 과제 지원 여부
    expSeq: number;                     // 전문가 시퀀스
    dmdReshSsnSeq: number;              // 수요조사 세션 시퀀스
}

/**
 * 국제회의 신청 정보
 */
export interface InterMeetingRequest {
    interStndMetgActPlanSeq: number;    // 국제표준화회의 활동계획 일련번호
    seq: number;                        // 시퀀스
    metgNm: string;                     // 회의명
    url: string;                        // URL
    metgPerdDd1: string;                // 회의 시작일 (ISO 8601)
    metgPerdDd2: string;                // 회의 종료일 (ISO 8601)
    metgPlac: string;                   // 회의 장소
    entType: string;                    // 참가 유형
    entQual: string;                    // 참가 자격
    majrAct: string;                    // 주요 활동
    expSeq: number;                     // 전문가 시퀀스
    dmdReshSsnSeq: number;              // 수요조사 세션 시퀀스
    actStnd: string | null;             // 활동 기준
    stndOrg: string | null;             // 표준화 기구
    orgNm: string;                      // 기구명
}

/**
 * 활동 계획 정보
 */
export interface DemandSurveyActPlan {
    interStndMetgActPlanSeq: number;    // 국제표준화회의 활동계획 일련번호
    seq: number;                        // 시퀀스
    dd: string;                         // 날짜 (ISO 8601)
    actPlan: string;                    // 활동 계획
    regDd: string;                      // 등록일 (ISO 8601)
    regNm: string;                      // 등록자명
    expSeq: number;                     // 전문가 시퀀스
    dmdReshSsnSeq: number;              // 수요조사 세션 시퀀스
}

/**
 * 활동 계획 기본 정보
 */
export interface DemandSurveyActPlanBasicInfo {
    interStndMetgActPlanSeq: number;    // 국제표준화회의 활동계획 일련번호
    expSeq: number;                     // 전문가 시퀀스
    dmdReshSsnSeq: number;              // 수요조사 세션 시퀀스
    frmSeq: number;                     // 양식 시퀀스
    entQual: string;                    // 참가 자격
    cmanRole: string;                   // 의장 역할
    totTpc: string;                     // 전체 주제
    entAreaTpc: string;                 // 참여 분야 주제
    majrActPlan: string;                // 주요 활동 계획
    ftnStndActPlan: string;             // 향후 표준화 활동 계획
    splyItem: string;                   // 지원 항목
    letterCnt: number;                  // 기고서 수
}

/**
 * 출장신청 수요조사 활동 상세 정보
 */
export interface DemandSurveyActMngDetail {
    letterList: {
        letterList: Letter[];
    };
    interMeetingRequest: InterMeetingRequest;
    stu: string;                        // 상태
    appRelt: string;                    // 승인 결과
    regDd: string;                      // 등록일 (ISO 8601)
    actPlanList: {
        demandSurveyActPlanList: DemandSurveyActPlan[];
        demandSurveyActPlanBasicInfo: DemandSurveyActPlanBasicInfo;
    };
}

/**
 * 출장신청 수요조사 활동 목록 조회 파라미터
 */
export interface GetDemandSurveyActMngListParams {
    searchText?: string;                // 전문가명 검색 텍스트
    orderColumn?: string;               // 정렬 컬럼 (EXP_NM, REG_DD)
    orderDirection?: 'ASC' | 'DESC';    // 정렬 방향
    dmdReshSsnSeq?: string;             // 수요조사 세션 시퀀스
    page?: number;                      // Zero-based page index (0..N)
    size?: number;                      // The size of the page to be returned
    sort?: string[];                    // Sorting criteria
}

/**
 * 출장신청 수요조사 활동 목록 조회 응답
 */
export interface GetDemandSurveyActMngListResponse {
    status: number;
    result: {
        demandSurveyActMngList: {
            content: DemandSurveyActMng[];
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
 * 출장신청 수요조사 활동 상세 조회 파라미터
 */
export interface GetDemandSurveyActMngDetailParams {
    dmdReshSsnSeq: string;              // 수요조사 세션 시퀀스 (required)
    expSeq: string;                     // 전문가 시퀀스 (required)
    interStndMetgActPlanSeq: string;    // 국제표준화회의 활동계획 일련번호 (required)
}

/**
 * 출장신청 수요조사 활동 상세 조회 응답
 */
export interface GetDemandSurveyActMngDetailResponse {
    status: number;
    result: DemandSurveyActMngDetail;
}

/**
 * 출장신청 수요조사 활동 목록 수정 파라미터
 */
export interface UpdateDemandSurveyActMngListParams {
    updateList: Array<{
        stu: string;                    // 상태
        interStndMetgActPlanSeq: string; // 국제표준화회의 활동계획 일련번호
    }>;
}

/**
 * 출장신청 수요조사 활동 목록 엑셀 다운로드 파라미터
 */
export interface DownExcelDemandSurveyActMngListParams {
    searchText?: string;                // 전문가명 검색 텍스트
    orderColumn?: string;               // 정렬 컬럼
    orderDirection?: 'ASC' | 'DESC';    // 정렬 방향
    dmdReshSsnSeq?: string;             // 수요조사 세션 시퀀스
}

// ============================================================================
// Types & Interfaces - 출장 변경 신청
// ============================================================================

/**
 * 출장 변경 신청 목록 항목
 */
export interface TripChangeApplication {
    seq: number;                        // 출장일정 변경, 철회 신청서 시퀀스
    dmdReshNm: string;                  // 수요조사명
    dmdReshSsnSeq: number;              // 수요조사 세션 시퀀스
    metgNm: string;                     // 회의명
    metgPlac: string;                   // 회의 장소
    nm: string;                         // 전문가명
    schdStu: string;                    // 상태
    regDd: string;                      // 등록일 (ISO 8601)
    expSeq?: number;                    // 전문가 시퀀스
    interStndMetgActPlanSeq?: number;   // 국제표준화회의 활동계획 일련번호
}

/**
 * 출장 변경 신청 상세 정보
 */
export interface TripChangeApplicationDetail {
    seq: number;                        // 출장일정 변경, 철회 신청서 시퀀스
    expSeq: number;                     // 전문가 시퀀스
    frmSeq: number;                     // 양식 시퀀스
    dmdReshNm: string;                  // 수요조사명
    metgNm: string;                     // 회의명
    metgPlac: string;                   // 회의 장소
    reqStu: string;                     // 요청 상태
    nm: string;                         // 전문가명
    unit: string;                       // 소속
    pstn: string;                       // 직급
    rank: string;                       // 직책
    telNum: string;                     // 연락처
    eml: string;                        // 이메일
    entMetgNm: string;                  // 참가 회의명
    schdStu: string;                    // 상태
    uptBefDd1: string;                  // 변경 전 시작일 (ISO 8601)
    uptBefDd2: string;                  // 변경 전 종료일 (ISO 8601)
    uptAftDd1: string;                  // 변경 후 시작일 (ISO 8601)
    uptAftDd2: string;                  // 변경 후 종료일 (ISO 8601)
    uptBefAtkt?: string;                // 변경 전 항공권
    uptBefAtktCnlComs?: number;         // 변경 전 항공권 취소 수수료
    uptBefAtktUptComs?: number;         // 변경 전 항공권 변경 수수료
    uptBefAtktHdlComs?: number;         // 변경 전 항공권 처리 수수료
    uptBefIsureEpn?: number;            // 변경 전 보험료
    uptBefStayEpn?: number;             // 변경 전 숙박비
    uptAftAtkt?: string;                // 변경 후 항공권
    uptAftAtktCnlComs?: number;         // 변경 후 항공권 취소 수수료
    uptAftAtktUptComs?: number;         // 변경 후 항공권 변경 수수료
    uptAftAtktHdlComs?: number;         // 변경 후 항공권 처리 수수료
    uptAftIsureEpn?: number;            // 변경 후 보험료
    uptAftStayEpn?: number;             // 변경 후 숙박비
    reqDd?: string;                     // 요청일 (ISO 8601)
    reqNmSign?: string;                 // 요청자 서명/이름
    stndMetgEntEpnReqSeq?: number;      // 표준화 회의 참가 경비 요청서 시퀀스
    fileId: string | null;              // 첨부파일 ID
    regDd: string;                      // 등록일 (ISO 8601)
}

/**
 * 출장 변경 신청 목록 조회 파라미터
 */
export interface GetTripChangeApplicationListParams {
    dmdReshNm?: string;                 // 수요조사명 검색어
    metgNm?: string;                    // 회의명 검색어
    metgPlac?: string;                  // 회의 장소 검색어
    nm?: string;                        // 성명 검색어
    sortField?: string;                 // 정렬 컬럼 (DMD_RESH_NM, REG_DD)
    sortDirection?: 'ASC' | 'DESC';     // 정렬 방향
    page?: number;                      // Zero-based page index (0..N)
    size?: number;                      // The size of the page to be returned
    sort?: string[];                    // Sorting criteria
}

/**
 * 출장 변경 신청 목록 조회 응답
 */
export interface GetTripChangeApplicationListResponse {
    status: number;
    result: {
        tripChangeApplicationList: {
            content: TripChangeApplication[];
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
 * 출장 변경 신청 상세 조회 파라미터
 */
export interface GetTripChangeApplicationDetailParams {
    seq: string;                        // 출장일정 변경, 철회 신청서 시퀀스 (required)
}

/**
 * 출장 변경 신청 상세 조회 응답
 */
export interface GetTripChangeApplicationDetailResponse {
    status: number;
    result: TripChangeApplicationDetail;
}

/**
 * 출장 변경 신청 목록 수정 파라미터
 */
export interface UpdateTripChangeApplicationListParams {
    updateList: Array<{
        schdStu: string;                // 상태 (예: "02")
        seq: string;                    // 출장일정 변경, 철회 신청서 시퀀스 (예: "102")
    }>;
}

// ============================================================================
// Types & Interfaces - 분기별 수요조사 일정 관리
// ============================================================================

/**
 * 분기별 수요조사 일정 항목 (목록용)
 */
export interface DemandSurveyScheduleMng {
    dmdReshSsnSeq: number;          // 수요조사 회차 순번
    dmdReshNm: string;              // 수요조사명
    perdDd1: string;                // 기간 시작일 (ISO 8601)
    perdDd2: string;                // 기간 종료일 (ISO 8601)
    stu: string;                    // 상태코드
    regDd: string;                  // 등록일 (ISO 8601)
}

/**
 * 분기별 수요조사 일정 상세 정보
 */
export interface DemandSurveyScheduleMngDetail {
    dmdReshSsnSeq: number;          // 수요조사 회차 순번
    dmdReshNm: string;              // 수요조사명
    perdDd1: string;                // 기간 시작일 (ISO 8601)
    perdDd2: string;                // 기간 종료일 (ISO 8601)
    stu: string;                    // 상태코드
    regDd: string;                  // 등록일 (ISO 8601)
}

/**
 * 분기별 수요조사 일정 목록 조회 파라미터
 */
export interface GetDemandSurveyScheduleMngListParams {
    dmdReshNm?: string;             // 수요조사 연구명
    sort?: string;                  // 정렬 기준 (DMD_RESH_NM_ASC, DMD_RESH_NM_DESC)
    page?: number;                  // Zero-based page index (0..N)
    size?: number;                  // The size of the page to be returned
}

/**
 * 분기별 수요조사 일정 목록 조회 응답
 */
export interface GetDemandSurveyScheduleMngListResponse {
    status: number;
    result: {
        demandSurveyScheduleMngList: {
            content: DemandSurveyScheduleMng[];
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
 * 분기별 수요조사 일정 상세 조회 파라미터
 */
export interface GetDemandSurveyScheduleMngDetailParams {
    dmdReshSsnSeq: string;          // 수요조사 회차 순번 (required)
}

/**
 * 분기별 수요조사 일정 상세 조회 응답
 */
export interface GetDemandSurveyScheduleMngDetailResponse {
    status: number;
    result: DemandSurveyScheduleMngDetail;
}

/**
 * 분기별 수요조사 일정 삽입 파라미터
 */
export interface InsertDemandSurveyScheduleMngParams {
    dmdReshNm: string;              // 수요조사명 (required)
    perdDd1: string;                // 기간 시작일 (required) 예: "2025-01-01"
    perdDd2: string;                // 기간 종료일 (required) 예: "2025-01-31"
    stu: string;                    // 상태코드 (required) 01~10
}

/**
 * 분기별 수요조사 일정 삽입 응답
 */
export interface InsertDemandSurveyScheduleMngResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

/**
 * 분기별 수요조사 일정 수정 파라미터
 */
export interface UpdateDemandSurveyScheduleMngParams {
    dmdReshNm: string;              // 수요조사명 (required)
    perdDd1: string;                // 기간 시작일 (required)
    perdDd2: string;                // 기간 종료일 (required)
    stu: string;                    // 상태코드 (required)
    dmdReshSsnSeq: string;          // 수요조사 회차 순번 (required)
    userId: string;                 // 사용자 ID (required)
}

/**
 * 분기별 수요조사 일정 수정 응답
 */
export interface UpdateDemandSurveyScheduleMngResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

/**
 * 분기별 수요조사 일정 목록 삭제 파라미터
 */
export interface DeleteDemandSurveyScheduleMngListParams {
    dmdReshSsnSeq: string;          // 수요조사 회차 순번 (required)
}

/**
 * 분기별 수요조사 일정 목록 엑셀 다운로드 파라미터
 */
export interface DownExcelDemandSurveyScheduleMngListParams {
    dmdReshNm?: string;             // 수요조사 연구명
    sort?: string;                  // 정렬 기준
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

/**
 * 연간 활동 계획서 항목 (목록용)
 */
export interface AnnualActivityPlan {
    yyActPlanSeq: number;           // 연간활동계획서 시퀀스
    expSeq: number;                 // 전문가 시퀀스
    frmSeq: number;                 // 양식 시퀀스
    dept: string;                   // 부서
    yy: string;                     // 년도
    nm: string;                     // 성명
    unit: string;                   // 소속
    pstn: string;                   // 직위
    regDd: string;                  // 등록일 (ISO 8601)
    uptDd?: string;                 // 수정일 (ISO 8601)
}

/**
 * 연간 활동 계획서 기본 정보
 */
export interface AnnualActivityPlanDetailBASEDTO {
    yyActPlanSeq: number;           // 연간활동계획서 시퀀스
    expSeq: number;                 // 전문가 시퀀스
    frmSeq: number;                 // 양식 시퀀스
    dept: string;                   // 부서
    yy: string;                     // 년도
    nm: string;                     // 성명
    unit: string;                   // 소속
    pstn: string;                   // 직위
    actPlan: string;                // 활동 계획
    regDd: string;                  // 등록일 (ISO 8601)
    regNm: string;                  // 등록자명
    uptDd: string;                  // 수정일 (ISO 8601)
    uptNm: string;                  // 수정자명
}

/**
 * 연간 활동 계획서 활동 정보
 */
export interface AnnualActivityPlanDetailActDTO {
    yyActPlanSeq: number;           // 연간활동계획서 시퀀스
    seq: number;                    // 시퀀스
    metgNm: string;                 // 회의명
    metgDd: string;                 // 회의 날짜 (ISO 8601)
    metgDd2: string;                // 회의 종료 날짜 (ISO 8601)
    actBdwn: string;                // 활동 내역
}

/**
 * 연간 활동 계획서 의장 정보
 */
export interface AnnualActivityPlanDetailChairDTO {
    yyActPlanSeq: number;           // 연간활동계획서 시퀀스
    seq: number;                    // 시퀀스
    orgNm: string;                  // 기구명
    cdNm: string;                   // 코드명 (예: 공식표준화, 사실표준화)
    interOrgNm: string;             // 국제기구명
    interComtNm: string;            // 국제위원회명
    cmanRole: string;               // 의장 역할
    termPerdDd1: string;            // 임기 시작일 (ISO 8601)
    termPerdDd2: string | null;     // 임기 종료일 (ISO 8601)
}

/**
 * 연간 활동 계획서 계획 정보
 */
export interface AnnualActivityPlanDetailPLANDTO {
    yyActPlanSeq: number;           // 연간활동계획서 시퀀스
    seq: number;                    // 시퀀스
    orgNm: string;                  // 기구명
    cdNm: string;                   // 코드명
    interComtNm: string;            // 국제위원회명
    metgDd: string;                 // 회의 날짜 (ISO 8601)
    metgDd2: string;                // 회의 종료 날짜 (ISO 8601)
    entType: string;                // 참가 유형 (예: 대면)
    entObj: string;                 // 참가 목적
    regNm: string;                  // 등록자명
}

/**
 * 연간 활동 계획서 상세 정보
 */
export interface AnnualActivityPlanDetail {
    annualActivityPlanDetailBASEDTO: AnnualActivityPlanDetailBASEDTO;
    annualActivityPlanDetailActDTOList: AnnualActivityPlanDetailActDTO[];
    annualActivityPlanDetailChairDTOList: AnnualActivityPlanDetailChairDTO[];
    annualActivityPlanDetailPLANDTOList: AnnualActivityPlanDetailPLANDTO[];
}

/**
 * 연간 활동 계획서 목록 조회 파라미터
 */
export interface GetAnnualActivityPlanListParams {
    loginId?: string;               // 회원 로그인 ID로 검색
    nm?: string;                    // 성명으로 검색
    unit?: string;                  // 소속으로 검색
    yy?: string;                    // 연도로 검색
    keyword?: string;               // 통합 검색어
    sort?: string;                  // 정렬 옵션 (NM_ASC, NM_DESC, REG_DD_ASC, REG_DD_DESC)
    page?: number;                  // Zero-based page index (0..N)
    size?: number;                  // The size of the page to be returned
}

/**
 * 연간 활동 계획서 목록 조회 응답
 */
export interface GetAnnualActivityPlanListResponse {
    status: number;
    result: {
        annualActivityPlanList: {
            content: AnnualActivityPlan[];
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
 * 연간 활동 계획서 상세 조회 파라미터
 */
export interface GetAnnualActivityPlanDetailParams {
    yyActPlanSeq: string;           // 연간활동계획서 시퀀스 (required)
}

/**
 * 연간 활동 계획서 상세 조회 응답
 */
export interface GetAnnualActivityPlanDetailResponse {
    status: number;
    result: AnnualActivityPlanDetail;
}

// ============================================================================
// API Functions
// ============================================================================

export const useIseAdditionalActivitiesApi = () => {
    const BASE_URL = `${process.env.NEXT_PUBLIC_ISE_API_URL || ''}/api/v1/ISE/cms/standardExpertAct`;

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
     * @returns TripExpensesApplicationDetail
     */
    const getTripExpensesApplicationDetail = async (params: GetTripExpensesApplicationDetailParams): Promise<TripExpensesApplicationDetail> => {
        const endpoint = `${BASE_URL}/tripExpensesApplication/GetTripExpensesApplicationDetail`;
        
        console.log('🔍 [getTripExpensesApplicationDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetTripExpensesApplicationDetailResponse>(endpoint, { params });
        
        console.log('✅ [getTripExpensesApplicationDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 출장 경비 신청 목록 수정
     * PUT /api/v1/ISE/cms/standardExpertAct/tripExpensesApplication/UpdateTripExpensesApplicationList
     * 
     * @param params - updateList (array[object]) - Request Body로 전송
     * @returns { resultMsg: string }
     */
    const updateTripExpensesApplicationList = async (params: UpdateTripExpensesApplicationListParams) => {
        const endpoint = `${BASE_URL}/tripExpensesApplication/UpdateTripExpensesApplicationList`;
        
        console.log('✏️ [updateTripExpensesApplicationList] 요청 시작:', {
            endpoint,
            params,
        });

        // PUT - Request Body로 전송
        const response = await axios.put<UpdateTripExpensesApplicationListResponse>(endpoint, params);
        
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
     * @param params - updateList (array[object]) - Request Body로 전송
     */
    const updateActStopList = async (params: UpdateActStopListParams) => {
        const endpoint = `${BASE_URL}/actStop/UpdateActStopList`;
        
        console.log('✏️ [updateActStopList] 요청 시작:', {
            endpoint,
            params,
        });

        // PUT - Request Body로 전송
        const response = await axios.put(endpoint, params);
        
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

    /**
     * 출장신청 수요조사 활동 목록 조회
     * GET /api/v1/ISE/cms/standardExpertAct/demandSurveyActMng/GetDemandSurveyActMngList
     * 
     * @param params - 검색 및 페이지네이션 파라미터
     * @returns demandSurveyActMngList (Spring Data Page 객체)
     */
    const getDemandSurveyActMngList = async (params?: GetDemandSurveyActMngListParams) => {
        const endpoint = `${BASE_URL}/demandSurveyActMng/GetDemandSurveyActMngList`;
        
        console.log('📋 [getDemandSurveyActMngList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetDemandSurveyActMngListResponse>(endpoint, { params });
        
        console.log('✅ [getDemandSurveyActMngList] 응답 받음:', response.data);

        return response.data.result.demandSurveyActMngList;
    };

    /**
     * 출장신청 수요조사 활동 상세 조회
     * GET /api/v1/ISE/cms/standardExpertAct/demandSurveyActMng/GetDemandSurveyActMngDetail
     * 
     * @param params - dmdReshSsnSeq, expSeq, interStndMetgActPlanSeq (모두 required)
     * @returns DemandSurveyActMngDetail
     */
    const getDemandSurveyActMngDetail = async (params: GetDemandSurveyActMngDetailParams): Promise<DemandSurveyActMngDetail> => {
        const endpoint = `${BASE_URL}/demandSurveyActMng/GetDemandSurveyActMngDetail`;
        
        console.log('🔍 [getDemandSurveyActMngDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetDemandSurveyActMngDetailResponse>(endpoint, { params });
        
        console.log('✅ [getDemandSurveyActMngDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 출장신청 수요조사 활동 목록 수정
     * PUT /api/v1/ISE/cms/standardExpertAct/demandSurveyActMng/UpdateDemandSurveyActMngList
     * 
     * @param params - updateList (array[object]) - Request Body로 전송
     * @returns { resultMsg: string }
     */
    const updateDemandSurveyActMngList = async (params: UpdateDemandSurveyActMngListParams) => {
        const endpoint = `${BASE_URL}/demandSurveyActMng/UpdateDemandSurveyActMngList`;
        
        console.log('✏️ [updateDemandSurveyActMngList] 요청 시작:', {
            endpoint,
            params,
        });

        // PUT - Request Body로 전송
        const response = await axios.put(endpoint, params);
        
        console.log('✅ [updateDemandSurveyActMngList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 출장신청 수요조사 활동 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/standardExpertAct/demandSurveyActMng/DownExcelDemandSurveyActMngList
     * 
     * @param params - 검색 및 정렬 파라미터
     */
    const downExcelDemandSurveyActMngList = async (params?: DownExcelDemandSurveyActMngListParams) => {
        const endpoint = `${BASE_URL}/demandSurveyActMng/DownExcelDemandSurveyActMngList`;
        
        console.log('📥 [downExcelDemandSurveyActMngList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, { 
            params,
            responseType: 'blob' 
        });
        
        console.log('✅ [downExcelDemandSurveyActMngList] 응답 받음');

        return response.data;
    };

    // ========================================================================
    // 출장 변경 신청
    // ========================================================================

    /**
     * 출장 변경 신청 목록 조회
     * GET /api/v1/ISE/cms/standardExpertAct/tripChangeApplication/GetTripChangeApplicationList
     * 
     * @param params - 검색 및 페이지네이션 파라미터
     * @returns tripChangeApplicationList (Spring Data Page 객체)
     */
    const getTripChangeApplicationList = async (params?: GetTripChangeApplicationListParams) => {
        const endpoint = `${BASE_URL}/tripChangeApplication/GetTripChangeApplicationList`;
        
        console.log('📋 [getTripChangeApplicationList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetTripChangeApplicationListResponse>(endpoint, { params });
        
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

        const response = await axios.get<GetTripChangeApplicationDetailResponse>(endpoint, { params });
        
        console.log('✅ [getTripChangeApplicationDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 출장 변경 신청 목록 수정
     * PUT /api/v1/ISE/cms/standardExpertAct/tripChangeApplication/UpdateTripChangeApplicationList
     * 
     * @param params - updateList (array[object]) - Request Body로 전송
     * @returns { resultMsg: string }
     */
    const updateTripChangeApplicationList = async (params: UpdateTripChangeApplicationListParams) => {
        const endpoint = `${BASE_URL}/tripChangeApplication/UpdateTripChangeApplicationList`;
        
        console.log('✏️ [updateTripChangeApplicationList] 요청 시작:', {
            endpoint,
            params,
        });

        // PUT - Request Body로 전송
        const response = await axios.put(endpoint, params);
        
        console.log('✅ [updateTripChangeApplicationList] 응답 받음:', response.data);

        return response.data.result;
    };

    // ========================================================================
    // 분기별 수요조사 일정 관리
    // ========================================================================

    /**
     * 분기별 수요조사 일정 목록 조회
     * GET /api/v1/ISE/cms/standardExpertAct/demandSurveyScheduleMng/GetDemandSurveyScheduleMngList
     * 
     * @param params - 검색 및 페이지네이션 파라미터
     * @returns demandSurveyScheduleMngList (Spring Data Page 객체)
     */
    const getDemandSurveyScheduleMngList = async (params?: GetDemandSurveyScheduleMngListParams) => {
        const endpoint = `${BASE_URL}/demandSurveyScheduleMng/GetDemandSurveyScheduleMngList`;
        
        console.log('📋 [getDemandSurveyScheduleMngList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetDemandSurveyScheduleMngListResponse>(endpoint, { params });
        
        console.log('✅ [getDemandSurveyScheduleMngList] 응답 받음:', response.data);

        return response.data.result.demandSurveyScheduleMngList;
    };

    /**
     * 분기별 수요조사 일정 상세 조회
     * GET /api/v1/ISE/cms/standardExpertAct/demandSurveyScheduleMng/GetDemandSurveyScheduleMngDetail
     * 
     * @param params - dmdReshSsnSeq (수요조사 회차 순번) - required
     * @returns DemandSurveyScheduleMngDetail
     */
    const getDemandSurveyScheduleMngDetail = async (params: GetDemandSurveyScheduleMngDetailParams): Promise<DemandSurveyScheduleMngDetail> => {
        const endpoint = `${BASE_URL}/demandSurveyScheduleMng/GetDemandSurveyScheduleMngDetail`;
        
        console.log('🔍 [getDemandSurveyScheduleMngDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetDemandSurveyScheduleMngDetailResponse>(endpoint, { params });
        
        console.log('✅ [getDemandSurveyScheduleMngDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 분기별 수요조사 일정 삽입
     * POST /api/v1/ISE/cms/standardExpertAct/demandSurveyScheduleMng/InsertDemandSurveyScheduleMng
     * 
     * @param params - dmdReshNm, perdDd1, perdDd2, stu (모두 required) - query parameter로 전송
     * @returns { resultMsg: string }
     */
    const insertDemandSurveyScheduleMng = async (params: InsertDemandSurveyScheduleMngParams): Promise<InsertDemandSurveyScheduleMngResponse['result']> => {
        const endpoint = `${BASE_URL}/demandSurveyScheduleMng/InsertDemandSurveyScheduleMng`;
        
        console.log('➕ [insertDemandSurveyScheduleMng] 요청 시작:', {
            endpoint,
            params,
        });

        // POST지만 query parameter로 전송
        const response = await axios.post<InsertDemandSurveyScheduleMngResponse>(
            endpoint,
            null,
            { params }
        );
        
        console.log('✅ [insertDemandSurveyScheduleMng] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 분기별 수요조사 일정 수정
     * PUT /api/v1/ISE/cms/standardExpertAct/demandSurveyScheduleMng/UpdateDemandSurveyScheduleMng
     * 
     * @param params - dmdReshNm, perdDd1, perdDd2, stu, dmdReshSsnSeq, userId (모두 required) - Request Body(JSON)로 전송
     * @returns { resultMsg: string }
     */
    const updateDemandSurveyScheduleMng = async (params: UpdateDemandSurveyScheduleMngParams): Promise<UpdateDemandSurveyScheduleMngResponse['result']> => {
        const endpoint = `${BASE_URL}/demandSurveyScheduleMng/UpdateDemandSurveyScheduleMng`;
        
        console.log('✏️ [updateDemandSurveyScheduleMng] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<UpdateDemandSurveyScheduleMngResponse>(
            endpoint,
            params,
            {
                headers: {
                    'Content-Type': 'application/json;charset=UTF-8',
                },
            }
        );
        
        console.log('✅ [updateDemandSurveyScheduleMng] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 분기별 수요조사 일정 목록 삭제
     * DELETE /api/v1/ISE/cms/standardExpertAct/demandSurveyScheduleMng/DeleteDemandSurveyScheduleMngList
     * 
     * @param params - dmdReshSsnSeq (required) - Request Body로 JSON 전송
     * @returns { resultMsg: string }
     */
    const deleteDemandSurveyScheduleMngList = async (params: DeleteDemandSurveyScheduleMngListParams) => {
        const endpoint = `${BASE_URL}/demandSurveyScheduleMng/DeleteDemandSurveyScheduleMngList`;
        
        console.log('🗑️ [deleteDemandSurveyScheduleMngList] 요청 시작:', {
            endpoint,
            body: { deleteList: [params] },
        });

        // DELETE 요청에 Request Body로 JSON 전송
        const response = await axios({
            method: 'DELETE',
            url: endpoint,
            data: {
                deleteList: [params]
            },
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        });
        
        console.log('✅ [deleteDemandSurveyScheduleMngList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 분기별 수요조사 일정 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/standardExpertAct/demandSurveyScheduleMng/DownExcelDemandSurveyScheduleMngList
     * 
     * @param params - 검색 및 정렬 파라미터
     */
    const downExcelDemandSurveyScheduleMngList = async (params?: DownExcelDemandSurveyScheduleMngListParams) => {
        const endpoint = `${BASE_URL}/demandSurveyScheduleMng/DownExcelDemandSurveyScheduleMngList`;
        
        console.log('📥 [downExcelDemandSurveyScheduleMngList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, { 
            params,
            responseType: 'blob' 
        });
        
        console.log('✅ [downExcelDemandSurveyScheduleMngList] 응답 받음');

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

    /**
     * 연간 활동 계획서 목록 조회
     * GET /api/v1/ISE/cms/standardExpertAct/annualActivityPlan/GetAnnualActivityPlanList
     * 
     * @param params - 검색 및 페이지네이션 파라미터 (loginId, sort, page, size)
     * @returns annualActivityPlanList (Spring Data Page 객체)
     */
    const getAnnualActivityPlanList = async (params?: GetAnnualActivityPlanListParams) => {
        const endpoint = `${BASE_URL}/annualActivityPlan/GetAnnualActivityPlanList`;
        
        console.log('📋 [getAnnualActivityPlanList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetAnnualActivityPlanListResponse>(endpoint, { params });
        
        console.log('✅ [getAnnualActivityPlanList] 응답 받음:', response.data);

        return response.data.result.annualActivityPlanList;
    };

    /**
     * 연간 활동 계획서 상세 조회
     * GET /api/v1/ISE/cms/standardExpertAct/annualActivityPlan/GetAnnualActivityPlanDetail
     * 
     * @param params - yyActPlanSeq (연간활동계획서 시퀀스) - required
     * @returns AnnualActivityPlanDetail
     */
    const getAnnualActivityPlanDetail = async (params: GetAnnualActivityPlanDetailParams): Promise<AnnualActivityPlanDetail> => {
        const endpoint = `${BASE_URL}/annualActivityPlan/GetAnnualActivityPlanDetail`;
        
        console.log('🔍 [getAnnualActivityPlanDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetAnnualActivityPlanDetailResponse>(endpoint, { params });
        
        console.log('✅ [getAnnualActivityPlanDetail] 응답 받음:', response.data);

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

