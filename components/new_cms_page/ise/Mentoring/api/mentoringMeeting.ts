'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 멘토링 관리 -> 회의 현황 관리 API
 * 
 * 회의 목록 조회/상세/수정 및 멘토링 검색 조건 조회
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
 * 회의 목록 조회 파라미터
 */
export interface GetMeetingListParams {
    searchCond?: 'MTOR_NM' | 'SJ' | 'NULL';  // 검색 조건 (NM: 성명, SJ: 제목, NULL: 전체검색)
    searchText?: string;                      // 검색어
    orderColumn?: 'NM' | 'SJ' | 'REG_DD';    // 정렬 컬럼 (NM: 성명, SJ: 제목, REG_DD: 등록일)
    orderDirection?: 'ASC' | 'DESC';          // 정렬 방향 (ASC: 오름차순, DESC: 내림차순)
    mtrgRoomSeq?: string;                     // 멘토링 회의실 시퀀스
    page?: number;                            // Zero-based page index (0..N)
    size?: number;                            // The size of the page to be returned
    sort?: string[];                          // Sorting criteria
}

/**
 * 회의 정보 (목록용)
 */
export interface MeetingInfo {
    mtrgCommSeq: number;      // 회의 시퀀스
    sj?: string;              // 제목
    cont?: string;            // 회의 내용
    regNm?: string;           // 작성자 이름
    regDd?: string;           // 등록일 (ISO 8601)
    fileGrpSeq?: number | null; // 파일 그룹 시퀀스
    mtrgRoomNm?: string;      // 멘토링 회의실 이름
    mtrgRoomSeq?: number;     // 멘토링 회의실 시퀀스
    userId?: string;          // 사용자 ID
    mentorNm?: string;        // 멘토 이름
    menteeNm?: string;        // 멘티 이름
    stu?: string;             // 상태 (01: 대기, 02: 승인, 03: 반려)
}

/**
 * 회의 목록 조회 응답
 */
export interface GetMeetingListResponse {
    status: number;
    result: {
        meetingList: {
            content: MeetingInfo[];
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
 * 회의 상세 조회 파라미터
 */
export interface GetMeetingDetailParams {
    mtrgCommSeq: string;  // 멘토링 회의 시퀀스 (required)
}

/**
 * 회의 상세 정보
 */
export interface MeetingDetail {
    mtrgCommSeq: number;
    sj: string;               // 제목
    cont?: string;            // 회의 내용 (HTML)
    regNm: string;            // 작성자 이름
    regDd: string;            // 등록일 (ISO 8601)
    fileGrpSeq?: number | null; // 파일 그룹 시퀀스
    mtrgRoomNm: string;       // 멘토링 회의실 이름
    mtrgRoomSeq: number;      // 멘토링 회의실 시퀀스
    userId: string;           // 사용자 ID
    mentorNm: string;         // 멘토 이름
    menteeNm: string;         // 멘티 이름
}

/**
 * 회의 상세 조회 응답
 */
export interface GetMeetingDetailResponse {
    status: number;
    result: MeetingDetail | null;
}

/**
 * 멘토링 검색 조건 정보
 */
export interface MentoringCondition {
    mtrgRoomSeq: number;  // 멘토링 회의실 시퀀스
    mtrgRoomNm: string;   // 멘토링 회의실 이름
}

/**
 * 멘토링 검색 조건 목록 조회 응답
 */
export interface GetMentoringCondListResponse {
    status: number;
    result: MentoringCondition[];
}

/**
 * 회의 목록 수정 파라미터
 */
export interface UpdateMeetingListParams {
    updateMeetingList: Array<{
        stu: string;           // 상태 (01: 대기, 02: 승인, 03: 반려)
        mtrgCommSeq: string;   // 회의 시퀀스
        userId: string;        // 사용자 ID
    }>;
}

/**
 * 회의 목록 수정 응답
 */
export interface UpdateMeetingListResponse {
    status: number;
    result?: {
        resultMsg?: string;
    };
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 멘토링 관리 -> 회의 현황 관리 API Hook
 */
export const useIseMentoringMeetingApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/mentoringMng/meetingMng';

    /**
     * 회의 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/meetingMng/GetMeetingList
     * 
     * @param params - searchCond, searchText, orderColumn, orderDirection, mtrgRoomSeq, page, size
     * @returns meetingList (Spring Data Page 객체)
     */
    const getMeetingList = async (params?: GetMeetingListParams) => {
        const endpoint = `${BASE_URL}/GetMeetingList`;

        console.log('📋 [getMeetingList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetMeetingListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getMeetingList] 응답 받음:', response.data);

        return response.data.result.meetingList;
    };

    /**
     * 회의 상세 조회
     * GET /api/v1/ISE/cms/mentoringMng/meetingMng/GetMeetingDetail
     * 
     * @param params - mtrgCommSeq (멘토링 회의 시퀀스) - required
     * @returns MeetingDetail | null
     */
    const getMeetingDetail = async (params: GetMeetingDetailParams): Promise<MeetingDetail | null> => {
        const endpoint = `${BASE_URL}/GetMeetingDetail`;

        console.log('🔍 [getMeetingDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetMeetingDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getMeetingDetail] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 멘토링 검색 조건 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/meetingMng/GetMentoringCondList
     * 
     * @returns MentoringCondition[]
     */
    const getMentoringCondList = async (): Promise<MentoringCondition[]> => {
        const endpoint = `${BASE_URL}/GetMentoringCondList`;

        console.log('📋 [getMentoringCondList] 요청 시작:', {
            endpoint,
        });

        const response = await axios.get<GetMentoringCondListResponse>(endpoint);

        console.log('✅ [getMentoringCondList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 회의 목록 수정
     * PUT /api/v1/ISE/cms/mentoringMng/meetingMng/UpdateMeetingList
     * 
     * @param params - updateMeetingList (array[object]) - query parameter로 전송
     * @returns { resultMsg?: string }
     * 
     * PUT이지만 Query Parameters로 전송됨
     */
    const updateMeetingList = async (params: UpdateMeetingListParams): Promise<UpdateMeetingListResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdateMeetingList`;

        console.log('✏️ [updateMeetingList] 요청 시작:', {
            endpoint,
            params,
        });

        // PUT이지만 query parameter로 전송
        const response = await axios.put<UpdateMeetingListResponse>(
            endpoint,
            null,
            { params }
        );

        console.log('✅ [updateMeetingList] 응답 받음:', response.data);

        return response.data.result;
    };

    return {
        getMeetingList,
        getMeetingDetail,
        getMentoringCondList,
        updateMeetingList,
    };
};

