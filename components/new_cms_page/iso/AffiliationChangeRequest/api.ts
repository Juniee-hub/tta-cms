'use client';

import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

/* ----------------------------- 📘 소속 변경 요청 목록 조회 ----------------------------- */

export interface AffiliationChangeRequestListParams {
    name?: string; // 이름
    status?: string; // 상태
    departmentKor?: string; // 소속
    jobPosition?: string; // 직급
    loginId?: string; // 아이디
    page: number;
    size: number;
    sort?: string;
}

export interface AffiliationChangeRequestItem {
    name: string; // 이름
    loginId: string; // 아이디
    repEmail: string; // 이메일
    departmentKor: string; // 소속
    jobPosition: string; // 직급
    regDate: string; // 등록일
    status: string; // 상태 (0: 미승인, 1: 승인, 2: 반려 등)
}

export interface AffiliationChangeRequestListResponse {
    status: number;
    result: {
        affiliationChangeRequestList: {
            content: AffiliationChangeRequestItem[];
            totalElements: number;
            totalPages: number;
            size: number;
            number: number;
            numberOfElements: number;
            first: boolean;
            last: boolean;
            empty: boolean;
            pageable: {
                pageNumber: number;
                pageSize: number;
                sort: {
                    sorted: boolean;
                    empty: boolean;
                    unsorted: boolean;
                };
                offset: number;
                paged: boolean;
                unpaged: boolean;
            };
            sort: {
                sorted: boolean;
                empty: boolean;
                unsorted: boolean;
            };
        };
    };
}

export const useAffiliationChangeRequestListQuery = (params: AffiliationChangeRequestListParams, enabled = true) => {
    return useQuery({
        queryKey: ['AffiliationChangeRequestList', params],
        queryFn: async () => {
            const endpoint = `/api/iso/organizationChangeMng/GetAffiliationChangeRequestList`;

            // 빈 값 제거한 파라미터 생성
            const cleanParams: any = {
                page: params.page,
                size: params.size,
            };

            if (params.name) cleanParams.name = params.name;
            if (params.status) cleanParams.status = params.status;
            if (params.departmentKor) cleanParams.departmentKor = params.departmentKor;
            if (params.jobPosition) cleanParams.jobPosition = params.jobPosition;
            if (params.loginId) cleanParams.loginId = params.loginId;
            if (params.sort) cleanParams.sort = params.sort;

            const response = await axios.get(endpoint, {
                params: cleanParams,
            });

            console.log('📡 목록 API 응답:', response.data);

            const data = response.data;
            if (data.status === 200 && data.result && data.result.affiliationChangeRequestList) {
                return data.result.affiliationChangeRequestList;
            }
            throw new Error('Invalid response format');
        },
        enabled,
        staleTime: 1000 * 60 * 3,
        retry: 1,
    });
};

/* ----------------------------- 📘 소속 변경 요청 상세 조회 ----------------------------- */

export interface AffiliationChangeRequestDetail {
    loginId: string; // 아이디
    beforeDepartment: string; // 변경 전 소속
    beforeJobPosition: string; // 변경 전 직급
    beforeContact: string; // 변경 전 연락처
    beforeRepEmail: string; // 변경 전 이메일
    afterDepartment: string; // 변경 후 소속
    afterJobPosition: string; // 변경 후 직급
    afterContact: string; // 변경 후 연락처
    afterRepEmail: string; // 변경 후 이메일
    fileId: number; // 첨부파일 ID
    changeReason: string; // 변경 사유
    rejectReason?: string; // 반려 사유 (반려 상태일 때만)
}

export interface AffiliationChangeRequestDetailResponse {
    status: number;
    result: AffiliationChangeRequestDetail | null;
}

export const useAffiliationChangeRequestDetailQuery = (userId: string, enabled = true) => {
    return useQuery({
        queryKey: ['AffiliationChangeRequestDetail', userId],
        queryFn: async () => {
            const endpoint = `/api/iso/organizationChangeMng/GetAffiliationChangeRequestDetails`;

            console.log('📡 상세 API 요청 - userId:', userId);

            const response = await axios.get(endpoint, {
                params: { userId },
            });

            console.log('✅ 상세 API 응답:', response.data);

            const data = response.data;
            if (data.status === 200) {
                return data.result;
            }
            throw new Error('Invalid response format');
        },
        enabled: enabled && !!userId,
        staleTime: 1000 * 60 * 3,
        retry: 1,
    });
};

/* ----------------------------- 📘 소속 변경 요청 수정 (승인/반려) ----------------------------- */

export interface UpdateAffiliationChangeRequestParams {
    userId: string; // 회원 고유 ID
    contact?: string; // 연락처
    repEmail?: string; // 대표이메일
    status: string; // 진행상태 (0:승인대기, 1:승인, 2:반려)
    rejectReason?: string; // 반려사유 (반려시 필요)
}

export interface UpdateAffiliationChangeRequestResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

export const updateAffiliationChangeRequest = async (
    params: UpdateAffiliationChangeRequestParams
): Promise<UpdateAffiliationChangeRequestResponse> => {
    const endpoint = `/api/iso/organizationChangeMng/UpdateAffiliationChangeRequest`;

    console.log('📡 수정 API 요청:', params);

    try {
        const response = await axios.put<UpdateAffiliationChangeRequestResponse>(endpoint, null, {
            params: {
                userId: params.userId,
                contact: params.contact,
                repEmail: params.repEmail,
                status: params.status,
                rejectReason: params.rejectReason,
            },
        });

        console.log('✅ 수정 API 응답:', response.data);

        return response.data;
    } catch (error: any) {
        console.error('❌ 수정 API 에러:', error);

        const resultMsg = error?.response?.data?.result?.resultMsg || error?.response?.data?.message || '처리 중 오류가 발생했습니다.';

        return {
            status: error?.response?.status || 500,
            result: { resultMsg },
        };
    }
};