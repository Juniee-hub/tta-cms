import axios from '@/lib/axios';

// CORS 문제 해결을 위해 Next.js 프록시 사용
const API_ROOT = `/api/iso`;
const ADMIN_MANAGEMENT_URL = `${API_ROOT}/adminManagement`;

// 관리자 목록 조회 파라미터
export interface AdminListParams {
    page?: number; // 페이지 번호 (0-based)
    size?: number; // 페이지 크기
    sort?: string[]; // 정렬 기준
}

// 관리자 목록 아이템
export interface AdminItem {
    rowNum: string;
    loginId: string;
    name: string;
    department: string;
    authNames: string;
    createdDate: string;
}

// 페이지 정보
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

// 관리자 목록 응답
export interface AdminListResponse {
    status: number;
    result: {
        adminList: {
            content: AdminItem[];
            pageable: Pageable;
            last: boolean;
            totalElements: number;
            totalPages: number;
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

export const adminManagementApi = {
    // 관리자 목록 조회
    getAdminList: async (params?: AdminListParams): Promise<AdminListResponse['result']> => {
        const apiParams: any = {
            page: params?.page ?? 0,
            size: params?.size ?? 20,
        };

        // 선택적 파라미터 추가
        if (params?.sort) {
            apiParams.sort = params.sort;
        }

        console.log('📋 [getAdminList] API 요청 시작');
        console.log('  - URL:', `${ADMIN_MANAGEMENT_URL}/GetAdminList`);
        console.log('  - 파라미터:', apiParams);

        const res = await axios.get<AdminListResponse>(
            `${ADMIN_MANAGEMENT_URL}/GetAdminList`,
            {
                params: apiParams,
                paramsSerializer: {
                    indexes: null,
                },
            }
        );

        console.log('✅ [getAdminList] API 응답:', res.data);

        return res.data.result;
    },
};

export default adminManagementApi;

