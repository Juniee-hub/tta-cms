'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 멘토링 신청 관리 API
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

/**
 * 신청 목록 조회 파라미터
 */
export interface GetApplyListParams {
    searchCond?: string;            // 검색 조건 (NM: 성명, DET_AREA: 세부분야, ACTAREA: 대분류, NULL: 전체검색)
    searchText?: string;            // 검색어
    searchGrp?: string;             // 코드 그룹 검색 (26: 멘토링 구분, 27: 대분류, 지원분야)
    searchCd?: string;              // 코드값 필터
    orderColumn?: string;           // 정렬 컬럼 (NM: 성명, REG_DD: 등록일)
    orderDirection?: 'ASC' | 'DESC'; // 정렬 방향
    searchStndOrg?: string;         // 표준화 기구 검색(표준화 기구 코드)
    page?: number;                  // Zero-based page index (0..N)
    size?: number;                  // The size of the page to be returned
    sort?: string[];                // Sorting criteria
}

/**
 * 신청 정보 (목록용)
 */
export interface ApplyInfo {
    mtrgReqSeq: number;             // 멘토링 신청 시퀀스
    frmSeq?: number;                // 양식 시퀀스
    nm: string;                     // 성명
    unit?: string;                  // 소속
    actarea?: string;               // 대분류
    detArea?: string;               // 세부분야
    stndOrg?: string;               // 목표 표준화 기구
    orgNm?: string;                 // 목표 표준화 기구명
    mtrglv?: string;                // 멘토링 구분
    wish?: string;                  // 멘토명 (희망 멘토)
    fialMtor?: number;              // 지정 멘토 시퀀스
    stu?: string;                   // 상태
    reqDd?: string;                 // 승인일 (ISO 8601)
    regDd?: string;                 // 등록일 (ISO 8601)
    apprDd?: string | null;         // 승인일 (ISO 8601)
}

/**
 * 신청 목록 조회 응답
 */
export interface GetApplyListResponse {
    status: number;
    result: {
        applyList: {
            content: ApplyInfo[];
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
 * 신청 상세 조회 파라미터
 */
export interface GetApplyDetailParams {
    mtrgReqSeq: string;  // 멘토링 신청 시퀀스 (required)
}

/**
 * 신청 상세 정보
 */
export interface ApplyDetail {
    mtrgReqSeq: number;             // 멘토링 신청 시퀀스
    frmSeq: number;                 // 양식 시퀀스
    nm: string;                     // 성명
    birtDd: string;                 // 생년월일 (ISO 8601)
    unit: string;                   // 소속
    pstn: string;                   // 직위
    postNum: string;                // 우편번호
    addr1: string;                  // 주소
    addr2: string;                  // 상세주소
    cellNum: string;                // 연락처
    eml: string;                    // 이메일
    actarea: string;                // 대분류
    detArea: string;                // 세부분야
    orgNm: string;                  // 목표 표준화 기구
    mtrglv: string;                 // 멘토링 구분
    wish1: string;                  // 1지망
    wish2: string;                  // 2지망
    tgtRelt: string;                // 목표 관계
    mtrgReqBgnd: string;            // 멘토링 신청 배경
    mtrgReqIsu: string;             // 멘토링 신청 이슈
    rlatPropGomtBusi: string;       // 관련 사업
    reqDd: string;                  // 요청일 (ISO 8601)
    reqNmSign: string;              // 요청자 서명
    stu: string;                    // 상태
    fialMtor: number;               // 지정 멘토 시퀀스
    regDd: string;                  // 등록일 (ISO 8601)
    regNm: string;                  // 등록자명
    uptDd: string;                  // 수정일 (ISO 8601)
    uptNm: string;                  // 수정자명
    termPerdDd1: string;            // 기간 시작일 (ISO 8601)
    termPerdDd2: string;            // 기간 종료일 (ISO 8601)
    delYn: 'Y' | 'N';               // 삭제 여부
    fileGrpSeq: number;             // 파일 그룹 시퀀스
}

/**
 * 신청 상세 조회 응답
 */
export interface GetApplyDetailResponse {
    status: number;
    result: ApplyDetail;
}

/**
 * 신청 목록 엑셀 다운로드 파라미터
 */
export interface DownExcelApplyListParams {
    searchCond?: string;            // 검색 조건 (NM: 성명, DET_AREA: 세부분야, ACTAREA: 대분류, NULL: 전체검색)
    searchText?: string;            // 검색어
    searchGrp?: string;             // 코드 그룹 검색 (26: 멘토링 구분, 27: 대분류, 지원분야)
    searchCd?: string;              // 코드값 필터
    orderColumn?: string;           // 정렬 컬럼 (NM: 성명, REG_DD: 등록일)
    orderDirection?: 'ASC' | 'DESC'; // 정렬 방향
    searchStndOrg?: string;         // 표준화 기구 검색(표준화 기구 코드)
}

/**
 * 멘토 정보
 */
export interface MentorInfo {
    expSeq: number;                 // 전문가 시퀀스
    nm: string;                     // 성명
    unit: string;                   // 소속
    unitOrgCd: string;              // 소속 기관 코드
    actStndOrg1: string;            // 활동 표준화 기구 1
    actArea1: string;               // 활동 분야 1
}

/**
 * 멘토 목록 조회 응답
 */
export interface GetMentorListResponse {
    status: number;
    result: MentorInfo[];
}

/**
 * 목표 표준화 기구 정보
 */
export interface TargetStndOrgInfo {
    seq: number;                    // 시퀀스
    stndOrg: string;                // 표준화 기구 (01: 공식, 02: 사실, 03: 기타)
    orgNm: string;                  // 기구명
    regDd: string;                  // 등록일 (ISO 8601)
    regNm: string | null;           // 등록자명
    uptDd: string | null;           // 수정일 (ISO 8601)
    uptNm: string | null;           // 수정자명
    useYn: 'Y' | 'N';               // 사용 여부
    ordr: number;                   // 정렬 순서
}

/**
 * 목표 표준화 기구 목록 조회 응답
 */
export interface GetTargetStndOrgListResponse {
    status: number;
    result: TargetStndOrgInfo[];
}

/**
 * 신청 목록 수정 아이템
 */
export interface ApplyUpdateItem {
    stu: string;            // 상태
    mtrgReqSeq: string;     // 멘토링 신청 시퀀스
}

/**
 * 신청 목록 수정 파라미터
 */
export interface UpdateApplyListParams {
    updateApplyList: ApplyUpdateItem[];  // 수정 대상 목록 (required)
}

/**
 * 신청 목록 수정 응답
 */
export interface UpdateApplyListResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 멘토링 신청 관리 API Hook
 */
export const useIseMentoringApplyApi = () => {
    const BASE_URL = `${process.env.NEXT_PUBLIC_ISE_API_URL || ''}/api/v1/ISE/cms/mentoringMng/applyMng`;

    /**
     * 신청 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/applyMng/GetApplyList
     * 
     * @param params - searchCond, searchText, searchGrp, searchCd, orderColumn, orderDirection, searchStndOrg, page, size, sort
     * @returns applyList (Spring Data Page 객체)
     */
    const getApplyList = async (params?: GetApplyListParams) => {
        const endpoint = `${BASE_URL}/GetApplyList`;

        console.log('📋 [getApplyList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetApplyListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getApplyList] 응답 받음:', response.data);

        return response.data.result.applyList;
    };

    /**
     * 신청 상세 조회
     * GET /api/v1/ISE/cms/mentoringMng/applyMng/GetApplyDetail
     * 
     * @param params - mtrgReqSeq (멘토링 신청 시퀀스) - required
     * @returns ApplyDetail
     */
    const getApplyDetail = async (params: GetApplyDetailParams): Promise<ApplyDetail> => {
        const endpoint = `${BASE_URL}/GetApplyDetail`;

        console.log('🔍 [getApplyDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetApplyDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getApplyDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 신청 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/mentoringMng/applyMng/DownExcelApplyList
     * 
     * @param params - searchCond, searchText, searchGrp, searchCd, orderColumn, orderDirection, searchStndOrg
     * @returns Blob (엑셀 파일)
     */
    const downExcelApplyList = async (params?: DownExcelApplyListParams): Promise<Blob> => {
        const endpoint = `${BASE_URL}/DownExcelApplyList`;

        console.log('📥 [downExcelApplyList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, {
            params,
            responseType: 'blob',
        });

        console.log('✅ [downExcelApplyList] 응답 받음');

        return response.data;
    };

    /**
     * 멘토 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/applyMng/GetMentorList
     * 
     * @returns MentorInfo[]
     */
    const getMentorList = async (): Promise<MentorInfo[]> => {
        const endpoint = `${BASE_URL}/GetMentorList`;

        console.log('👨‍🏫 [getMentorList] 요청 시작:', {
            endpoint,
        });

        const response = await axios.get<GetMentorListResponse>(endpoint);

        console.log('✅ [getMentorList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 목표 표준화 기구 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/applyMng/GetTargetStndOrgList
     * 
     * @returns TargetStndOrgInfo[]
     */
    const getTargetStndOrgList = async (): Promise<TargetStndOrgInfo[]> => {
        const endpoint = `${BASE_URL}/GetTargetStndOrgList`;

        console.log('🏢 [getTargetStndOrgList] 요청 시작:', {
            endpoint,
        });

        const response = await axios.get<GetTargetStndOrgListResponse>(endpoint);

        console.log('✅ [getTargetStndOrgList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 신청 목록 수정
     * PUT /api/v1/ISE/cms/mentoringMng/applyMng/UpdateApplyList
     * 
     * @param params - updateApplyList (수정 대상 목록 - stu, mtrgReqSeq 배열) - required
     * @returns { resultMsg: string }
     * 
     * PUT이지만 Query Parameters로 전송됨
     * updateApplyList는 JSON string으로 인코딩되어 전송됨
     */
    const updateApplyList = async (params: UpdateApplyListParams): Promise<UpdateApplyListResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdateApplyList`;

        console.log('✏️ [updateApplyList] 요청 시작:', {
            endpoint,
            params,
        });

        // updateApplyList를 JSON string으로 변환하여 query parameter로 전송
        const queryParams = {
            updateApplyList: JSON.stringify(params.updateApplyList)
        };

        const response = await axios.put<UpdateApplyListResponse>(
            endpoint,
            undefined,  // null 대신 undefined 사용
            { 
                params: queryParams,
                headers: {
                    'Content-Type': undefined  // Content-Type 헤더 제거
                },
                transformRequest: [(data, headers) => {
                    // Content-Type 헤더 완전히 제거
                    if (headers) {
                        delete headers['Content-Type'];
                    }
                    return data;
                }]
            }
        );

        console.log('✅ [updateApplyList] 응답 받음:', response.data);

        return response.data.result;
    };

    return {
        getApplyList,
        getApplyDetail,
        downExcelApplyList,
        getMentorList,
        getTargetStndOrgList,
        updateApplyList,
    };
};


