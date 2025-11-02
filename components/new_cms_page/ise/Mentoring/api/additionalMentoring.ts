'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 멘토링 관리 추가 API
 * 
 * 신청 관리, 회의 관리, 결과 관리
 */

// ============================================================================
// Types & Interfaces - 신청 관리
// ============================================================================

export interface ApplyManagement {
    applyId: string;
    menteeName?: string;
    mentorId?: string;
    mentorName?: string;
    applyDate: string;
    status?: string;
    targetOrgId?: string;
    regDate: string;
    modDate?: string;
}

export interface GetApplyListParams {
    searchKeyword?: string;
    searchValue?: string;
    page?: number;
    size?: number;
}

export interface MentorInfo {
    mentorId: string;
    mentorName: string;
    mentorEmail?: string;
    field?: string;
}

export interface TargetStndOrg {
    orgId: string;
    orgName: string;
    orgCode?: string;
}

// ============================================================================
// Types & Interfaces - 회의 관리
// ============================================================================

export interface MeetingManagement {
    meetingId: string;
    planId?: string;
    meetingTitle: string;
    meetingDate?: string;
    meetingLocation?: string;
    participants?: string;
    meetingContent?: string;
    status?: string;
    regDate: string;
    modDate?: string;
}

export interface MentoringCondition {
    conditionId: string;
    conditionName: string;
    conditionValue?: string;
}

// ============================================================================
// Types & Interfaces - 결과 관리
// ============================================================================

export interface ResultManagement {
    resultId: string;
    planId?: string;
    resultTitle: string;
    resultContent?: string;
    submitDate?: string;
    status?: string;
    regDate: string;
    modDate?: string;
}

// ============================================================================
// API Functions
// ============================================================================

export const useIseAdditionalMentoringApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/mentoringMng';

    // ========================================================================
    // 신청 관리
    // ========================================================================

    /**
     * 신청 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/applyMng/GetApplyList
     */
    const getApplyList = async (params?: GetApplyListParams) => {
        const endpoint = `${BASE_URL}/applyMng/GetApplyList`;
        console.log('📋 [getApplyList] 요청 시작:', { endpoint, params });
        const response = await axios.get(endpoint, { params });
        console.log('✅ [getApplyList] 응답 받음:', response.data);
        return response.data.result;
    };

    /**
     * 신청 상세 조회
     * GET /api/v1/ISE/cms/mentoringMng/applyMng/GetApplyDetail
     */
    const getApplyDetail = async (applyId: string) => {
        const endpoint = `${BASE_URL}/applyMng/GetApplyDetail`;
        const response = await axios.get(endpoint, { params: { applyId } });
        return response.data.result;
    };

    /**
     * 멘토 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/applyMng/GetMentorList
     */
    const getMentorList = async () => {
        const endpoint = `${BASE_URL}/applyMng/GetMentorList`;
        const response = await axios.get(endpoint);
        return response.data.result;
    };

    /**
     * 목표 표준화 기구 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/applyMng/GetTargetStndOrgList
     */
    const getTargetStndOrgList = async () => {
        const endpoint = `${BASE_URL}/applyMng/GetTargetStndOrgList`;
        const response = await axios.get(endpoint);
        return response.data.result;
    };

    /**
     * 신청 목록 수정
     * PUT /api/v1/ISE/cms/mentoringMng/applyMng/UpdateApplyList
     */
    const updateApplyList = async (params: any) => {
        const endpoint = `${BASE_URL}/applyMng/UpdateApplyList`;
        const response = await axios.put(endpoint, params);
        return response.data.result;
    };

    /**
     * 신청 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/mentoringMng/applyMng/DownExcelApplyList
     */
    const downExcelApplyList = async () => {
        const endpoint = `${BASE_URL}/applyMng/DownExcelApplyList`;
        const response = await axios.get(endpoint, { responseType: 'blob' });
        return response.data;
    };

    // ========================================================================
    // 회의 관리
    // ========================================================================

    /**
     * 회의 현황 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/meetingMng/GetMeetingList
     */
    const getMeetingList = async (params?: any) => {
        const endpoint = `${BASE_URL}/meetingMng/GetMeetingList`;
        const response = await axios.get(endpoint, { params });
        return response.data.result;
    };

    /**
     * 회의 현황 상세 조회
     * GET /api/v1/ISE/cms/mentoringMng/meetingMng/GetMeetingDetail
     */
    const getMeetingDetail = async (meetingId: string) => {
        const endpoint = `${BASE_URL}/meetingMng/GetMeetingDetail`;
        const response = await axios.get(endpoint, { params: { meetingId } });
        return response.data.result;
    };

    /**
     * 멘토링 검색 조건 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/meetingMng/GetMentoringCondList
     */
    const getMentoringCondList = async () => {
        const endpoint = `${BASE_URL}/meetingMng/GetMentoringCondList`;
        const response = await axios.get(endpoint);
        return response.data.result;
    };

    /**
     * 회의 현황 목록 수정
     * PUT /api/v1/ISE/cms/mentoringMng/meetingMng/UpdateMeetingList
     */
    const updateMeetingList = async (params: any) => {
        const endpoint = `${BASE_URL}/meetingMng/UpdateMeetingList`;
        const response = await axios.put(endpoint, params);
        return response.data.result;
    };

    // ========================================================================
    // 결과 관리
    // ========================================================================

    /**
     * 결과 목록 조회
     * GET /api/v1/ISE/cms/mentoringMng/resultMng/GetResultList
     */
    const getResultList = async (params?: any) => {
        const endpoint = `${BASE_URL}/resultMng/GetResultList`;
        const response = await axios.get(endpoint, { params });
        return response.data.result;
    };

    /**
     * 결과 상세 조회
     * GET /api/v1/ISE/cms/mentoringMng/resultMng/GetResultDetail
     */
    const getResultDetail = async (resultId: string) => {
        const endpoint = `${BASE_URL}/resultMng/GetResultDetail`;
        const response = await axios.get(endpoint, { params: { resultId } });
        return response.data.result;
    };

    /**
     * 결과 목록 수정
     * PUT /api/v1/ISE/cms/mentoringMng/resultMng/UpdateResultList
     */
    const updateResultList = async (params: any) => {
        const endpoint = `${BASE_URL}/resultMng/UpdateResultList`;
        const response = await axios.put(endpoint, params);
        return response.data.result;
    };

    return {
        // 신청 관리
        getApplyList,
        getApplyDetail,
        getMentorList,
        getTargetStndOrgList,
        updateApplyList,
        downExcelApplyList,
        // 회의 관리
        getMeetingList,
        getMeetingDetail,
        getMentoringCondList,
        updateMeetingList,
        // 결과 관리
        getResultList,
        getResultDetail,
        updateResultList,
    };
};

