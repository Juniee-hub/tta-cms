import axios from '@/lib/axios';

// CORS 문제 해결을 위해 Next.js 프록시 사용
// next.config.js 프록시: /api/iso/:path* → http://211.253.241.175:8050/api/v1/ISO/cms/:path*
// 예: /api/iso/memberManage/GetMemberList → http://211.253.241.175:8050/api/v1/ISO/cms/memberManage/GetMemberList
const API_ROOT = `/api/v1/ISO`;
const MEMBER_MANAGE_URL = `${API_ROOT}/memberManage`;
const COMMON_URL = `${API_ROOT}/common`;

// API 명세에 맞춘 파라미터
export interface MemberListParams {
    searchValue1?: string; // 0:전체, 1:이름, 2:소속, 3:직위, 4:아이디
    searchKeyword?: string; // 검색어
    searchValue2?: string; // Y:정상, N:탈퇴, D:휴면
    searchValue3?: string; // 전문위원회 마스터 코드
    searchValue4?: string; // 전문위원회 고유번호
    searchValue5?: string; // E:소속 있음
    pageable?: {
        page: number;
        size: number;
        sort?: string[];
    };
    // 또는 flat하게
    pageNumber?: number;
    pageSize?: number;
}

export interface MemberItem {
    no: number;
    id: string;
    name: string;
    contact: string;
    repEmail: string;
    departmentKor: string;
    jobPosition: string;
    cmtTypeArr: string;
    cmtNameArr: string;
    teamFieldName: string;
    regDate: string;
    dormantDay: string;
    outDate: string | null;
    useAt: string;
}

export interface MemberListResponse {
    totalCount: number;
    list: MemberItem[];
}

export interface DownloadReasonPayload {
    reason: string;
}

export const memberApi = {
    getMemberList: async (params?: MemberListParams): Promise<MemberListResponse> => {
        // API 명세에 맞게 flat한 파라미터 구성 (Swagger 형식)
        const apiParams: any = {
            searchValue1: params?.searchValue1 ?? '0',
            page: params?.pageNumber ?? 0,
            size: params?.pageSize ?? 10,
            sort: 'string',
        };

        // 선택적 파라미터만 조건부로 추가
        if (params?.searchKeyword) {
            apiParams.searchKeyword = params.searchKeyword;
        }
        if (params?.searchValue2) {
            apiParams.searchValue2 = params.searchValue2;
        }
        if (params?.searchValue3) {
            apiParams.searchValue3 = params.searchValue3;
        }
        if (params?.searchValue4) {
            apiParams.searchValue4 = params.searchValue4;
        }
        if (params?.searchValue5) {
            apiParams.searchValue5 = params.searchValue5;
        }

        console.log('API 요청 URL:', `${MEMBER_MANAGE_URL}/GetMemberList`);
        console.log('API 요청 파라미터:', apiParams);

        const res = await axios.get(`${MEMBER_MANAGE_URL}/GetMemberList`, {
            params: apiParams,
            paramsSerializer: {
                indexes: null, // 배열 파라미터를 평평하게 직렬화
            },
        });

        console.log('API 응답:', res.data);

        const page = res.data?.result?.memberList ?? {};
        const content = page?.content ?? [];
        const total = page?.totalElements ?? content.length ?? 0;

        return {
            totalCount: total,
            list: content,
        };
    },

    insertDownloadReason: (payload: DownloadReasonPayload) => axios.post(`${COMMON_URL}/InsertDownloadReason`, payload).then((res) => res.data),
};

export default memberApi;
