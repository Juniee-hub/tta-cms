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
    /**
     * 전문위원회 관리 고유번호 (상세 조회용 키)
     */
    tbExpCmtRef?: number | null;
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

            // 빈 값 제거한 파라미터 생성
            const cleanParams: any = {
                cmtType: params.cmtType,
                page: params.page,
                size: params.size,
                sort: params.sort,
            };

            // 백엔드 API 파라미터: content (내용 검색), cmtName (전문위원회)
            if (params.searchKeyword && params.searchKeyword.trim()) {
                cleanParams.content = params.searchKeyword.trim();
            }

            if (params.specializedCommittee && params.specializedCommittee.trim()) {
                cleanParams.cmtName = params.specializedCommittee.trim();
            }

            if (process.env.NODE_ENV === 'development') {
                console.log('📋 [useGetOverviewList] 요청 시작:', {
                    endpoint,
                    originalParams: params,
                    cleanParams,
                });
            }

            const response = await axios.get<OverviewListResponse>(endpoint, {
                params: cleanParams,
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
    USER_NAME?: string; // 성명 (기존 필드)
    name?: string; // 성명 (신규 응답)
    COUNTRY_CODE_NAME?: string; // 국가 (기존 필드)
    country?: string; // 국가 (신규 응답)
    BELONG_CODE_NAME?: string; // 소속 (기존 필드)
    organization?: string; // 소속 (신규 응답)
    position?: string; // 직책 (신규 응답)
    USER_REG_DATE?: string; // 등록일
    CMT_NAME?: string; // 위원회명
    CMT_TYPE?: string; // 위원회 타입
}

export interface ChairItem {
    USER_NAME?: string; // 성명 (기존 필드)
    name?: string; // 성명 (신규 응답)
    COUNTRY_CODE_NAME?: string; // 국가
    country?: string;
    BELONG_CODE_NAME?: string; // 소속
    organization?: string;
    position?: string;
    TENURE_DAY_START?: string; // 임기 시작일 (기존 응답)
    TENURE_DAY_END?: string; // 임기 종료일 (기존 응답)
    tenureDayStart?: string; // 임기 시작일 (신규 응답)
    tenureDayEnd?: string; // 임기 종료일 (신규 응답)
    tenureStartDate?: string; // 임기 시작일 (기타 케이스)
    tenureEndDate?: string; // 임기 종료일 (기타 케이스)
    USER_REG_DATE?: string; // 등록일
    CMT_NAME?: string; // 위원회명
    CMT_TYPE?: string; // 위원회 타입
}

export interface WGItem {
    WG_NAME?: string; // WG 약어 (기존 응답)
    wgName?: string; // WG 약어 (신규 응답)
    WG_NAME_KOR?: string; // WG 국문명 (기존 응답)
    wgNameKor?: string; // WG 국문명 (신규 응답)
    WG_NAME_ENG?: string; // WG 영문명
    wgNameEng?: string;
    wgDesc?: string; // WG 설명 (신규 응답)
    COUNTRY_CODE_NAME?: string; // 국가
    country?: string;
    USER_NAME?: string; // 성명 (의장)
    name?: string;
    TENURE_DAY_START?: string; // 임기 시작일
    TENURE_DAY_END?: string; // 임기 종료일
    tenureDayStart?: string;
    tenureDayEnd?: string;
    BELONG_CODE_NAME?: string; // 소속
    organization?: string;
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
 * @param no - 목록조회에서 조회되는 no 값
 * @param cmtType - 위원회 타입 (A: JTC1, B: ISO, C: IEC)
 */
export const useGetOverviewDetails = (no: string | number, cmtType?: 'A' | 'B' | 'C') => {
    return useQuery<OverviewDetailsResult, Error>({
        queryKey: ['overviewDetails', no, cmtType],
        queryFn: async () => {
            // Next.js 프록시를 통한 API 호출
            const endpoint = '/api/iso/overviewManage/GetOverviewDetails';

            const params: any = { no };
            if (cmtType) {
                params.cmtType = cmtType;
            }

            if (process.env.NODE_ENV === 'development') {
                console.log('📄 [useGetOverviewDetails] 요청 시작:', {
                    endpoint,
                    params,
                    fullUrl: `${endpoint}?${new URLSearchParams(params).toString()}`,
                });
            }

            try {
                const response = await axios.get<OverviewDetailsResponse>(endpoint, {
                    params,
                });

                if (process.env.NODE_ENV === 'development') {
                    console.log('✅ [useGetOverviewDetails] 응답 성공:', {
                        status: response.status,
                        fullResponse: response.data,
                        result: response.data.result,
                        secretaryList: response.data.result?.secretaryList,
                        chairList: response.data.result?.chairList,
                        wgList: response.data.result?.wgList,
                        overviewContent: response.data.result?.overviewContent,
                    });
                }

                // 응답 구조 검증
                if (!response.data.result) {
                    console.error('❌ [useGetOverviewDetails] 응답 구조 오류: result 필드가 없습니다.', response.data);
                    throw new Error('응답 데이터 구조가 올바르지 않습니다.');
                }

                // 응답에서 result 부분만 반환
                const result = response.data.result;

                // 데이터가 비어있는 경우 로깅
                if (process.env.NODE_ENV === 'development') {
                    if (!result.secretaryList || result.secretaryList.length === 0) {
                        console.warn('⚠️ [useGetOverviewDetails] secretaryList가 비어있습니다.');
                    }
                    if (!result.chairList || result.chairList.length === 0) {
                        console.warn('⚠️ [useGetOverviewDetails] chairList가 비어있습니다.');
                    }
                    if (!result.wgList || result.wgList.length === 0) {
                        console.warn('⚠️ [useGetOverviewDetails] wgList가 비어있습니다.');
                    }
                    if (!result.overviewContent) {
                        console.warn('⚠️ [useGetOverviewDetails] overviewContent가 null입니다.');
                    }
                }

                return result;
            } catch (error: any) {
                console.error('❌ [useGetOverviewDetails] 요청 실패:', {
                    message: error.message,
                    response: error.response?.data,
                    status: error.response?.status,
                    no,
                });

                // 백엔드에서 반환한 에러 메시지가 있으면 사용
                const errorMessage = error.response?.data?.message
                    || error.response?.data?.error
                    || error.message
                    || '요청 처리 중 오류가 발생했습니다.';

                const enhancedError = new Error(errorMessage);
                // 원본 에러 정보 유지
                (enhancedError as any).response = error.response;
                (enhancedError as any).status = error.response?.status;
                throw enhancedError;
            }
        },
        enabled: !!no && !!cmtType,
        retry: false, // 400 에러는 재시도하지 않음
        throwOnError: false, // 에러 발생 시 예외를 던지지 않음 (isError 상태로만 관리)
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
    resultMsg?: string; // 성공 응답
    code?: number; // 에러 응답
    message?: string; // 에러 메시지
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
            console.log('✅ [updateOverview] 응답 받음:', {
                status: response.status,
                data: response.data,
            });
        }

        // 에러 응답 체크 (code가 있으면 에러)
        if (response.data.code !== undefined) {
            const errorMessage = response.data.message || '수정에 실패했습니다.';
            throw new Error(errorMessage);
        }

        // 성공 응답 (resultMsg가 있으면 성공)
        if (process.env.NODE_ENV === 'development' && response.data.resultMsg) {
            console.log('✅ [updateOverview] 수정 성공:', response.data.resultMsg);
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

