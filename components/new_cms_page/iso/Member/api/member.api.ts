import axios from '@/lib/axios';

const API_ROOT = `${process.env.NEXT_PUBLIC_ISO_API_URL}`;

const MEMBER_MANAGE_URL = `${API_ROOT}/memberManage`;
const COMMON_URL = `${API_ROOT}/common`;

// Types

// 회원관리 - 회원목록조회
export interface MemberListParams {
    pageNumber?: number;
    pageSize?: number;
    searchKeyword?: string;
    memberType?: string;
    state?: string;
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
    // GET Requests
    getMemberList: async (params?: MemberListParams): Promise<MemberListResponse> => {
        const res = await axios.get(`${MEMBER_MANAGE_URL}/GetMemberList`, { params });

        const page = res.data?.result?.memberList ?? {};
        const content = page?.content ?? [];

        const total = page?.totalElements ?? content.length ?? 0;

        return {
            totalCount: total,
            list: content,
        };
    },

    // POST Requests
    insertDownloadReason: (payload: DownloadReasonPayload) => axios.post(`${COMMON_URL}/InsertDownloadReason`, payload).then((res) => res.data),
};

export default memberApi;
