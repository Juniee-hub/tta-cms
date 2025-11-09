'use client';

import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';

// CORS 문제 해결을 위해 Next.js 프록시 사용
// next.config.js 프록시: /api/iso/:path* → {NEXT_PUBLIC_ISO_API_URL}/api/v1/ISO/cms/:path*
// 예: /api/iso/overviewManage/GetOverviewList → http://211.253.241.175:8050/api/v1/ISO/cms/overviewManage/GetOverviewList

/* ----------------------------- 📘 개요관리 목록 조회 ----------------------------- */
export interface OverviewListParams {
    cmtType: 'A' | 'B' | 'C'; // A: JTC1, B: ISO, C: IEC
    page: number;
    size: number;
    sort: string;
    searchKeyword?: string;
    specializedCommittee?: string;
}

export interface OverviewItem {
    cmtType: string;
    cmtName: string;
    no: number;
    contentId: number | null;
    content: string | null;
}

export interface OverviewListResult {
    overviewList: {
        content: OverviewItem[];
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
}

export interface OverviewListResponse {
    status: number;
    result: OverviewListResult;
}

/**
 * 개요관리 목록 조회 Hook
 */
export const useGetOverviewList = (params: OverviewListParams) => {
    return useQuery<OverviewListResult>({
        queryKey: ['overviewList', params],
        queryFn: async () => {
            // Next.js 프록시를 통한 API 호출
            const endpoint = '/api/iso/overviewManage/GetOverviewList';
            
            if (process.env.NODE_ENV === 'development') {
                console.log('📋 [useGetOverviewList] 요청 시작:', {
                    endpoint,
                    params,
                });
            }

            const response = await axios.get<OverviewListResponse>(endpoint, {
                params,
            });

            if (process.env.NODE_ENV === 'development') {
                console.log('✅ [useGetOverviewList] 응답 받음:', response.data);
            }

            // 응답에서 result 부분만 반환
            return response.data.result;
        },
        enabled: !!params.cmtType,
    });
};

/* ----------------------------- 📘 개요관리 상세 조회 ----------------------------- */
export interface SecretaryItem {
    USER_NAME: string; // 성명
    COUNTRY_CODE_NAME?: string; // 국가
    BELONG_CODE_NAME?: string; // 소속
    USER_REG_DATE?: string; // 등록일
    CMT_NAME?: string; // 위원회명
    CMT_TYPE?: string; // 위원회 타입
}

export interface ChairItem {
    USER_NAME: string; // 성명
    COUNTRY_CODE_NAME?: string; // 국가
    BELONG_CODE_NAME?: string; // 소속
    TENURE_DAY_START?: string; // 임기 시작일
    TENURE_DAY_END?: string; // 임기 종료일
    USER_REG_DATE?: string; // 등록일
    CMT_NAME?: string; // 위원회명
    CMT_TYPE?: string; // 위원회 타입
}

export interface WGItem {
    WG_NAME?: string; // WG 약어
    WG_NAME_KOR?: string; // WG 국문명
    WG_NAME_ENG?: string; // WG 영문명
    COUNTRY_CODE_NAME?: string; // 국가
    USER_NAME?: string; // 성명 (의장)
    TENURE_DAY_START?: string; // 임기 시작일
    TENURE_DAY_END?: string; // 임기 종료일
    BELONG_CODE_NAME?: string; // 소속
    WG_TYPE?: string; // WG 타입
    USER_REG_DATE?: string; // 등록일
    CMT_NAME?: string; // 위원회명
    CMT_TYPE?: string; // 위원회 타입
}

export interface OverviewContent {
    contentId?: number | null;
    menuId?: number | null;
    tbExpCmtRef?: number | null;
    content: string;
    lastModifiedDate: string;
    registrant?: string;
    registrationDate?: string;
    modifier?: string;
}

export interface OverviewDetailsResult {
    secretaryList: SecretaryItem[];
    chairList: ChairItem[];
    wgList: WGItem[];
    overviewContent: OverviewContent;
}

export interface OverviewDetailsResponse {
    status: number;
    result: OverviewDetailsResult;
}

/**
 * 개요관리 상세 조회 Hook
 */
export const useGetOverviewDetails = (tbExpCmtRef: string | number) => {
    return useQuery<OverviewDetailsResult>({
        queryKey: ['overviewDetails', tbExpCmtRef],
        queryFn: async () => {
            // Next.js 프록시를 통한 API 호출
            const endpoint = '/api/iso/overviewManage/GetOverviewDetails';
            
            if (process.env.NODE_ENV === 'development') {
                console.log('📄 [useGetOverviewDetails] 요청 시작:', {
                    endpoint,
                    tbExpCmtRef,
                    fullUrl: `${endpoint}?tbExpCmtRef=${tbExpCmtRef}`,
                });
            }

            try {
                const response = await axios.get<OverviewDetailsResponse>(endpoint, {
                    params: { tbExpCmtRef },
                });

                if (process.env.NODE_ENV === 'development') {
                    console.log('✅ [useGetOverviewDetails] 응답 성공:', {
                        status: response.status,
                        data: response.data,
                    });
                }

                // 응답 구조 검증
                if (!response.data.result) {
                    console.error('❌ [useGetOverviewDetails] 응답 구조 오류: result 필드가 없습니다.', response.data);
                    throw new Error('응답 데이터 구조가 올바르지 않습니다.');
                }

                // 응답에서 result 부분만 반환
                return response.data.result;
            } catch (error: any) {
                console.error('❌ [useGetOverviewDetails] 요청 실패:', {
                    message: error.message,
                    response: error.response?.data,
                    status: error.response?.status,
                    tbExpCmtRef,
                });
                throw error;
            }
        },
        enabled: !!tbExpCmtRef,
        retry: false, // 400 에러는 재시도하지 않음
    });
};

/* ----------------------------- 📝 개요관리 수정 ----------------------------- */
export interface UpdateOverviewParams {
    contentId?: number; // 컨텐츠ID (우선검색)
    menuId?: number; // 메뉴ID (contentId 미제공 시 사용)
    content: string; // 수정할 내용 (required)
    updater?: string; // 수정자ID
}

export interface UpdateOverviewResponse {
    status: number;
    result: {
        message?: string;
        success?: boolean;
    };
}

/**
 * 개요 수정 함수
 */
export const updateOverview = async (params: UpdateOverviewParams): Promise<void> => {
    const endpoint = '/api/iso/overviewManage/overview';
    
    if (process.env.NODE_ENV === 'development') {
        console.log('✏️ [updateOverview] 요청 시작:', {
            endpoint,
            params,
        });
    }

    try {
        // application/x-www-form-urlencoded 형식으로 전송
        const formData = new URLSearchParams();
        if (params.contentId) formData.append('contentId', params.contentId.toString());
        if (params.menuId) formData.append('menuId', params.menuId.toString());
        formData.append('content', params.content);
        if (params.updater) formData.append('updater', params.updater);

        const response = await axios.put<UpdateOverviewResponse>(endpoint, formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });

        if (process.env.NODE_ENV === 'development') {
            console.log('✅ [updateOverview] 수정 성공:', response.data);
        }

        if (response.data.status !== 200) {
            throw new Error('수정에 실패했습니다.');
        }
    } catch (error: any) {
        console.error('❌ [updateOverview] 수정 실패:', {
            message: error.message,
            response: error.response?.data,
            status: error.response?.status,
        });
        throw error;
    }
};

