import dayjs from 'dayjs';
import axios from '@/lib/axios';

const API_ROOT = '/api/iso';
const PRIVACY_HISTORY_URL = `${API_ROOT}/personalInfoHistory/PersonalInfoHistory`;

export interface PrivacyHistoryListParams {
    page?: number;
    size?: number;
    sort?: string[];
    keyword?: string;
    infoSubjectId?: string;
    infoSubjectNm?: string;
    handlerId?: string;
    handlerNm?: string;
    title?: string;
}

export interface PrivacyHistoryRawItem {
    infoSubjectId: string | null;
    infoSubjectNm: string | null;
    handlerId: string | null;
    handlerNm: string | null;
    workCode: string | null;
    title: string | null;
    accessIp: string | null;
    performDate: string | null;
}

export interface PrivacyHistoryListResponse {
    status: number;
    result: {
        personalInfoHistoryList: {
            content: PrivacyHistoryRawItem[];
            totalElements: number;
            totalPages: number;
            number: number;
            size: number;
            pageable?: {
                pageNumber?: number;
                pageSize?: number;
                offset?: number;
            };
        };
    };
}

export interface PrivacyHistoryItem {
    id: string;
    rowNumber: string;
    infoSubjectId: string;
    infoSubjectName: string;
    handlerId: string;
    handlerName: string;
    task: string;
    purpose: string;
    accessIp: string;
    performDate: string;
}

export interface PrivacyHistoryListResult {
    totalCount: number;
    totalPages: number;
    pageNumber: number;
    pageSize: number;
    list: PrivacyHistoryItem[];
}

const WORK_CODE_LABEL: Record<string, string> = {
    R: '조회',
    C: '생성',
    U: '수정',
    D: '삭제',
    E: '다운로드',
};

const sanitizeValue = (value: string | null | undefined) => {
    if (value === null || value === undefined || value === '') {
        return '-';
    }
    return value;
};

export const privacyHistoryApi = {
    getPrivacyHistoryList: async (params?: PrivacyHistoryListParams): Promise<PrivacyHistoryListResult> => {
        const cleanParams: Record<string, unknown> = {
            page: params?.page ?? 0,
            size: params?.size ?? 20,
        };

        if (params?.sort && params.sort.length > 0) {
            cleanParams.sort = params.sort;
        }

        if (params) {
            const filterKeys: (keyof PrivacyHistoryListParams)[] = ['keyword', 'infoSubjectId', 'infoSubjectNm', 'handlerId', 'handlerNm', 'title'];
            filterKeys.forEach((key) => {
                const value = params[key];
                if (value !== undefined && value !== null && value !== '') {
                    cleanParams[key as string] = value;
                }
            });
        }

        console.log('🔍 [privacyHistoryApi] 개인정보조회 이력 요청', {
            url: PRIVACY_HISTORY_URL,
            params: cleanParams,
        });

        const response = await axios.get<PrivacyHistoryListResponse>(PRIVACY_HISTORY_URL, {
            params: cleanParams,
            paramsSerializer: {
                indexes: null,
            },
        });

        const page = response.data?.result?.personalInfoHistoryList;
        const content = Array.isArray(page?.content) ? page?.content : [];
        const totalCount = typeof page?.totalElements === 'number' ? page.totalElements : content.length;
        const pageNumber = typeof page?.number === 'number' ? page.number : params?.page ?? 0;
        const pageSize = typeof page?.size === 'number' ? page.size : params?.size ?? 20;
        const totalPages = typeof page?.totalPages === 'number' ? page.totalPages : Math.max(1, Math.ceil(totalCount / (pageSize || 1)));
        const offset = typeof page?.pageable?.offset === 'number' ? page.pageable.offset : pageNumber * pageSize;

        const list: PrivacyHistoryItem[] = content.map((item, index) => {
            const workCode = item.workCode ?? '';
            return {
                id: `${offset + index + 1}`,
                rowNumber: (offset + index + 1).toString(),
                infoSubjectId: sanitizeValue(item.infoSubjectId),
                infoSubjectName: sanitizeValue(item.infoSubjectNm),
                handlerId: sanitizeValue(item.handlerId),
                handlerName: sanitizeValue(item.handlerNm),
                task: sanitizeValue(WORK_CODE_LABEL[workCode] ?? workCode),
                purpose: sanitizeValue(item.title),
                accessIp: sanitizeValue(item.accessIp),
                performDate: item.performDate ? dayjs(item.performDate).format('YYYY-MM-DD HH:mm:ss') : '-',
            };
        });

        return {
            totalCount,
            totalPages,
            pageNumber,
            pageSize,
            list,
        };
    },
};

export default privacyHistoryApi;

