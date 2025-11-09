import axios from '@/lib/axios';

// CORS 문제 해결을 위해 Next.js 프록시 사용
// next.config.js 프록시: /api/iso/:path* → http://211.253.241.175:8050/api/v1/ISO/cms/:path*
// 예: /api/iso/memberManage/GetMemberList → http://211.253.241.175:8050/api/v1/ISO/cms/memberManage/GetMemberList
const API_ROOT = `/api/iso`;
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

export interface ExpertCommitteeHistoryParams {
    userId: string;
    pageNumber?: number;
    pageSize?: number;
    sort?: string;
}

export interface ExpertCommitteeHistoryItem {
    id: number | string;
    specializedCommitteeName?: string;
    affiliatedCommitteeName?: string;
    wgName?: string;
    position?: string;
    state?: string;
    appointmentDate?: string;
    dismissalDate?: string | null;
    [key: string]: any;
}

export interface ExpertCommitteeHistoryResponse {
    totalCount: number;
    list: ExpertCommitteeHistoryItem[];
    pageInfo: {
        pageNumber: number;
        pageSize: number;
    };
}

export interface MemberDetailParams {
    no: string | number; // 회원 고유 식별 번호
}

export interface MemberDetail {
    no: number;
    useAt: string; // Y:정상, N:탈퇴, D:휴면
    regDate: string;
    dormentDay: string;
    outDate: string | null;
    id: string;
    teamFieldRef: number;
    name: string;
    cmtEngLastName: string;
    cmtEngFirstName: string;
    contact: string;
    repEmail: string;
    subEmail1: string | null;
    send1At: string | null;
    subEmail2: string | null;
    send2At: string | null;
    subEmail3: string | null;
    send3At: string | null;
    subEmail4: string | null;
    send4At: string | null;
    departmentKor: string;
    departmentEng: string;
    jobPosition: string;
    fileId: string | null;
}

export interface MemberDetailResponse {
    status: number;
    result: MemberDetail;
}

export interface DownloadMemberExcelParams {
    searchValue1?: string; // 0:전체, 1:이름, 2:소속, 3:직위, 4:아이디
    searchKeyword?: string; // 검색어
    searchValue2?: string; // Y:정상, N:탈퇴, D:휴면
    searchValue3?: string; // 전문위원회 마스터 코드
    searchValue4?: string; // 전문위원회 고유번호
    searchValue5?: string; // E:소속 있음
}

export interface DownloadMemberExcelResponse {
    fileName: string;
    contentType: string;
    base64: string;
    size: number;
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

    getExpertCommitteeHistoryList: async (params: ExpertCommitteeHistoryParams): Promise<ExpertCommitteeHistoryResponse> => {
        if (!params?.userId) {
            throw new Error('userId는 필수 값입니다.');
        }

        const apiParams = {
            userId: params.userId,
            page: params.pageNumber ?? 0,
            size: params.pageSize ?? 10,
            sort: params.sort ?? 'string',
        };

        console.log('API 요청 URL:', `${MEMBER_MANAGE_URL}/GetExpertCommitteeHistoryList`);
        console.log('API 요청 파라미터:', apiParams);

        const res = await axios.get(`${MEMBER_MANAGE_URL}/GetExpertCommitteeHistoryList`, {
            params: apiParams,
            paramsSerializer: {
                indexes: null,
            },
        });

        console.log('API 응답:', res.data);

        const page = res.data?.result?.committeeHistoryList ?? {};
        const content: any[] = Array.isArray(page?.content) ? page.content : [];
        const total = typeof page?.totalElements === 'number' ? page.totalElements : content.length;
        const offset = typeof page?.pageable?.offset === 'number' ? page.pageable.offset : apiParams.page * apiParams.size;

        const list = content.map((item, index) => ({
            id: item?.id ?? offset + index + 1,
            ...item,
        }));

        return {
            totalCount: total,
            list,
            pageInfo: {
                pageNumber: typeof page?.pageable?.pageNumber === 'number' ? page.pageable.pageNumber : apiParams.page,
                pageSize: typeof page?.pageable?.pageSize === 'number' ? page.pageable.pageSize : apiParams.size,
            },
        };
    },

    getMemberDetail: async (params: MemberDetailParams): Promise<MemberDetail> => {
        console.log('API 요청 URL:', `${MEMBER_MANAGE_URL}/GetMemberDetails`);
        console.log('API 요청 파라미터:', params);

        const res = await axios.get<MemberDetailResponse>(`${MEMBER_MANAGE_URL}/GetMemberDetails`, {
            params: {
                no: params.no,
            },
        });

        console.log('API 응답:', res.data);

        return res.data.result;
    },

    downloadMemberExcelList: async (params?: DownloadMemberExcelParams): Promise<Blob> => {
        // API 명세에 맞게 파라미터 구성
        const apiParams: any = {};

        // 선택적 파라미터 추가 (빈 문자열이 아닌 경우만)
        if (params?.searchValue1 !== undefined) {
            apiParams.searchValue1 = params.searchValue1;
        }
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

        console.log('🔽 [downloadMemberExcelList] API 요청 시작');
        console.log('  - URL:', `${MEMBER_MANAGE_URL}/DownloadMemberExcelList`);
        console.log('  - 파라미터:', apiParams);

        // API가 바이너리 파일을 직접 반환하므로 responseType을 blob으로 설정
        const res = await axios.get(`${MEMBER_MANAGE_URL}/DownloadMemberExcelList`, {
            params: apiParams,
            responseType: 'blob', // 바이너리 데이터를 Blob으로 받음
        });

        console.log('✅ [downloadMemberExcelList] API 응답 받음');
        console.log('  - 응답 타입:', typeof res.data);
        console.log('  - Blob 크기:', res.data.size, 'bytes');
        console.log('  - Blob 타입:', res.data.type);

        return res.data;
    },
};

export default memberApi;
