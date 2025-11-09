'use client';

import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

/* ----------------------------- 🎨 목업 데이터 (테스트용) ----------------------------- */

const MOCK_LIST_DATA = {
    content: [
        {
            name: '홍길동',
            loginId: 'user001',
            repEmail: 'hong@example.com',
            departmentKor: '개발1팀',
            jobPosition: '선임연구원',
            regDate: '2025-10-20T10:30:00.000Z',
            status: '0', // 승인대기
        },
        {
            name: '김철수',
            loginId: 'user002',
            repEmail: 'kim@example.com',
            departmentKor: '기획팀',
            jobPosition: '책임연구원',
            regDate: '2025-10-21T14:20:00.000Z',
            status: '1', // 승인
        },
        {
            name: '이영희',
            loginId: 'user003',
            repEmail: 'lee@example.com',
            departmentKor: '디자인팀',
            jobPosition: '주임연구원',
            regDate: '2025-10-22T09:15:00.000Z',
            status: '2', // 미승인
        },
        {
            name: '박민수',
            loginId: 'user004',
            repEmail: 'park@example.com',
            departmentKor: '마케팅팀',
            jobPosition: '연구원',
            regDate: '2025-10-23T16:45:00.000Z',
            status: '3', // 반려
        },
        {
            name: '정수진',
            loginId: 'user005',
            repEmail: 'jung@example.com',
            departmentKor: '인사팀',
            jobPosition: '선임연구원',
            regDate: '2025-10-24T11:00:00.000Z',
            status: '0', // 승인대기
        },
    ],
    totalElements: 5,
    totalPages: 1,
    size: 10,
    number: 0,
    numberOfElements: 5,
    first: true,
    last: true,
    empty: false,
    pageable: {
        pageNumber: 0,
        pageSize: 10,
        sort: {
            sorted: false,
            empty: true,
            unsorted: true,
        },
        offset: 0,
        paged: true,
        unpaged: false,
    },
    sort: {
        sorted: false,
        empty: true,
        unsorted: true,
    },
};

const MOCK_DETAIL_DATA: { [key: string]: any } = {
    user001: {
        loginId: 'user001',
        beforeDepartment: '개발1팀',
        beforeJobPosition: '선임연구원',
        beforeContact: '02-1234-5678',
        beforeRepEmail: 'hong.old@example.com',
        afterDepartment: '개발2팀',
        afterJobPosition: '책임연구원',
        afterContact: '02-9876-5432',
        afterRepEmail: 'hong.new@example.com',
        fileId: 1001,
        changeReason: '부서 이동으로 인한 소속 변경 및 승진',
    },
    user002: {
        loginId: 'user002',
        beforeDepartment: '기획팀',
        beforeJobPosition: '책임연구원',
        beforeContact: '02-2222-3333',
        beforeRepEmail: 'kim.old@example.com',
        afterDepartment: '전략팀',
        afterJobPosition: '수석연구원',
        afterContact: '02-4444-5555',
        afterRepEmail: 'kim.new@example.com',
        fileId: 1002,
        changeReason: '조직 개편에 따른 부서 이동',
    },
    user003: {
        loginId: 'user003',
        beforeDepartment: '디자인팀',
        beforeJobPosition: '주임연구원',
        beforeContact: '02-3333-4444',
        beforeRepEmail: 'lee.old@example.com',
        afterDepartment: 'UX팀',
        afterJobPosition: '선임연구원',
        afterContact: '02-5555-6666',
        afterRepEmail: 'lee.new@example.com',
        fileId: 1003,
        changeReason: '직무 변경 및 승진',
    },
    user004: {
        loginId: 'user004',
        beforeDepartment: '마케팅팀',
        beforeJobPosition: '연구원',
        beforeContact: '02-4444-5555',
        beforeRepEmail: 'park.old@example.com',
        afterDepartment: '영업팀',
        afterJobPosition: '주임연구원',
        afterContact: '02-6666-7777',
        afterRepEmail: 'park.new@example.com',
        fileId: 1004,
        changeReason: '개인 사정으로 인한 부서 변경',
        rejectReason: '소속 기관 변경 사유가 불충분합니다. 추가 서류를 제출해주시기 바랍니다.',
    },
    user005: {
        loginId: 'user005',
        beforeDepartment: '인사팀',
        beforeJobPosition: '선임연구원',
        beforeContact: '02-5555-6666',
        beforeRepEmail: 'jung.old@example.com',
        afterDepartment: '총무팀',
        afterJobPosition: '책임연구원',
        afterContact: '02-7777-8888',
        afterRepEmail: 'jung.new@example.com',
        fileId: 1005,
        changeReason: '경력 개발을 위한 부서 이동',
    },
};

// 목업 데이터 사용 여부 (테스트 완료 후 false로 변경)
const USE_MOCK_DATA = false; // 실제 API 사용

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
            // 🎨 목업 데이터 사용 (테스트용)
            if (USE_MOCK_DATA) {
                console.log('📦 목업 데이터 사용 중...');
                await new Promise((resolve) => setTimeout(resolve, 500)); // 로딩 시뮬레이션
                return MOCK_LIST_DATA;
            }

            // CORS 문제 해결을 위해 Next.js 프록시 사용
            // /api/iso/:path* → ${NEXT_PUBLIC_ISO_API_URL}/api/v1/ISO/cms/:path*
            // /api/iso/organizationChangeMng/GetAffiliationChangeRequestList → http://211.253.241.175:8050/api/v1/ISO/cms/organizationChangeMng/GetAffiliationChangeRequestList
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

            console.log('API 응답:', response.data);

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
            // 🎨 목업 데이터 사용 (테스트용)
            if (USE_MOCK_DATA) {
                console.log(`📦 목업 상세 데이터 사용 중... (userId: ${userId})`);
                await new Promise((resolve) => setTimeout(resolve, 300)); // 로딩 시뮬레이션
                return MOCK_DETAIL_DATA[userId] || null;
            }

            const endpoint = `/api/iso/organizationChangeMng/GetAffiliationChangeRequestDetails`;

            const response = await axios.get(endpoint, {
                params: { userId },
            });

            console.log('상세 API 응답:', response.data);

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
    // 🎨 목업 데이터 사용 (테스트용)
    if (USE_MOCK_DATA) {
        console.log('📦 목업 수정 API 사용 중...', params);
        await new Promise((resolve) => setTimeout(resolve, 500));
        return {
            status: 200,
            result: {
                resultMsg: '처리가 완료되었습니다.',
            },
        };
    }

    const endpoint = `/api/iso/organizationChangeMng/UpdateAffiliationChangeRequest`;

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

        console.log('수정 API 응답:', response.data);

        return response.data;
    } catch (error: any) {
        const resultMsg = error?.response?.data?.result?.resultMsg || error?.response?.data?.message || '처리 중 오류가 발생했습니다.';

        return {
            status: error?.response?.status || 500,
            result: { resultMsg },
        };
    }
};
