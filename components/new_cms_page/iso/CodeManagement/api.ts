'use client';

import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

/* ----------------------------- 📝 타입 정의 ----------------------------- */

export interface CodeListItem {
    no: number;
    categoryCode: string;
    dataName: string;
    regDate: string;
    useYn: 'Y' | 'N';
}

export interface GroupCodeItem {
    groupCode: string;
    groupName: string;
    useYn: 'Y' | 'N';
    regDate: string;
}

export interface CodeListResponse {
    status: number;
    result: {
        codeList: {
            content: CodeListItem[];
            pageable: {
                sort: {
                    sorted: boolean;
                    empty: boolean;
                    unsorted: boolean;
                };
                pageNumber: number;
                pageSize: number;
                offset: number;
                paged: boolean;
                unpaged: boolean;
            };
            last: boolean;
            totalElements: number;
            totalPages: number;
            sort: {
                sorted: boolean;
                empty: boolean;
                unsorted: boolean;
            };
            size: number;
            number: number;
            numberOfElements: number;
            first: boolean;
            empty: boolean;
        };
    };
}

export interface GroupCodeListResponse {
    status: number;
    result: {
        codeList: {
            content: GroupCodeItem[];
            pageable: {
                sort: {
                    sorted: boolean;
                    empty: boolean;
                    unsorted: boolean;
                };
                pageNumber: number;
                pageSize: number;
                offset: number;
                paged: boolean;
                unpaged: boolean;
            };
            last: boolean;
            totalElements: number;
            totalPages: number;
            sort: {
                sorted: boolean;
                empty: boolean;
                unsorted: boolean;
            };
            size: number;
            number: number;
            numberOfElements: number;
            first: boolean;
            empty: boolean;
        };
    };
}

export interface GetCodeListParams {
    categoryCode?: string;
    no?: string;
    dataName?: string;      // 코드상세명 검색용
    sortDirection?: 'ASC' | 'DESC';
    page: number;
    size: number;
    sort?: string;
}

export interface GetGroupCodeListParams {
    groupCode?: string;             // 그룹 코드 검색 (Swagger 상 파라미터 이름)
    categoryName?: string;         // 그룹명 검색 (BE에서 지원하면 사용, 아니면 무시됨)
    sortDirection?: 'ASC' | 'DESC';
    page: number;
    size: number;
    sort?: string | string[];
}

export interface UpdateCodeParams {
    noList: string; // "1,2,3" 형태
    categoryCode?: string; // 코드그룹 코드 (백엔드 지원 여부 확인 필요)
    useYn?: 'Y' | 'N';
    dataName?: string;
}

export interface DeleteCodeParams {
    no: string; // 단일 no 또는 복수 no
}

export interface InsertCodeParams {
    categoryCode: string;
    dataName: string;
    useYn: 'Y' | 'N';
}

export interface InsertGroupCodeParams {
    categoryCode: string;
    categoryName: string;
    useYn: 'Y' | 'N';
}

export interface UpdateGroupCodeParams {
    categoryCodes: string; // "GRP001,GRP002" 형태
    categoryName?: string;
    useYn?: 'Y' | 'N';
}

export interface DeleteGroupCodeParams {
    categoryCodes: string;
}

export interface ApiResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

/* ----------------------------- 🔌 API 함수 ----------------------------- */

/**
 * 코드 상세 목록 조회
 */
export const getCodeList = async (params: GetCodeListParams): Promise<CodeListResponse> => {
    const response = await axios.get<CodeListResponse>('/api/iso/codeManagement/GetCodeList', {
        params,
    });
    return response.data;
};

/**
 * 코드 그룹 목록 조회
 */
export const getGroupCodeList = async (
    params: GetGroupCodeListParams,
): Promise<GroupCodeListResponse> => {
    const { sort, sortDirection, ...rest } = params;

    let sortParam: string | string[] | undefined = sort;

    // sort + sortDirection -> "regDate,desc" 형태로 변환
    if (sort && sortDirection) {
        const dir = sortDirection.toLowerCase(); // ✅ asc/desc 로 변환
        if (Array.isArray(sort)) {
            sortParam = sort.map((field) => `${field},${dir}`);
        } else {
            sortParam = `${sort},${dir}`;
        }
    }

    const response = await axios.get<GroupCodeListResponse>(
        '/api/iso/codeManagement/GetGroupCodeList',
        {
            params: {
                ...rest,
                ...(sortParam ? { sort: sortParam } : {}),
            },
            paramsSerializer: {
                indexes: null,
            },
        },
    );

    return response.data;
};

/**
 * 코드 그룹 단건 조회
 */
export const getGroupCodeDetail = async (groupCode: string): Promise<GroupCodeItem | null> => {
    const response = await axios.get<GroupCodeListResponse>('/api/iso/codeManagement/GetGroupCodeList', {
        params: {
            groupCode,
            page: 0,
            size: 1,
        },
    });
    const content = response.data.result.codeList.content;
    return content.length > 0 ? content[0] : null;
};

/**
 * 코드 그룹 등록
 */
export const insertGroupCode = async (params: InsertGroupCodeParams): Promise<ApiResponse> => {
    const response = await axios.post<ApiResponse>('/api/iso/codeManagement/InsertGroupCode', null, {
        params,
    });
    return response.data;
};

/**
 * 코드 그룹 수정
 */
export const updateGroupCode = async (params: UpdateGroupCodeParams): Promise<ApiResponse> => {
    const response = await axios.put<ApiResponse>('/api/iso/codeManagement/UpdateGroupCode', null, {
        params,
    });
    return response.data;
};

/**
 * 코드 그룹 삭제
 */
export const deleteGroupCode = async (params: DeleteGroupCodeParams): Promise<ApiResponse> => {
    const response = await axios.delete<ApiResponse>('/api/iso/codeManagement/DeleteGroupCode', {
        params,
    });
    return response.data;
};

/**
 * 코드 상세 단건 조회
 * getCodeDetails API가 존재하지 않으므로 GetCodeList를 사용하여 no로 필터링
 */
export const getCodeDetail = async (no: string): Promise<CodeListItem | null> => {
    const response = await axios.get<CodeListResponse>('/api/iso/codeManagement/GetCodeList', {
        params: {
            no,
            page: 0,
            size: 1,
        },
    });
    const content = response.data.result.codeList.content;
    return content.length > 0 ? content[0] : null;
};

/**
 * 코드 등록
 */
export const insertCode = async (params: InsertCodeParams): Promise<ApiResponse> => {
    const response = await axios.post<ApiResponse>('/api/iso/codeManagement/InsertCode', null, {
        params,
    });
    return response.data;
};

/**
 * 코드 수정
 */
export const updateCode = async (params: UpdateCodeParams): Promise<ApiResponse> => {
    const response = await axios.put<ApiResponse>('/api/iso/codeManagement/UpdateCode', null, {
        params,
    });
    return response.data;
};

/**
 * 코드 삭제
 */
export const deleteCode = async (params: DeleteCodeParams): Promise<ApiResponse> => {
    const response = await axios.delete<ApiResponse>('/api/iso/codeManagement/DeleteCode', {
        params,
    });
    return response.data;
};

/* ----------------------------- 🪝 React Query Hooks ----------------------------- */

/**
 * 코드 상세 목록 조회 훅
 */
export const useGetCodeList = (params: GetCodeListParams) => {
    return useQuery({
        queryKey: ['codeList', params],
        queryFn: () => getCodeList(params),
        staleTime: 1000 * 60 * 5, // 5분
    });
};

/**
 * 코드 그룹 목록 조회 훅
 */
export const useGetGroupCodeList = (params: GetGroupCodeListParams) => {
    return useQuery({
        queryKey: ['groupCodeList', params],
        queryFn: () => getGroupCodeList(params),
        staleTime: 1000 * 60 * 5, // 5분
    });
};

/**
 * 코드 그룹 단건 조회 훅
 */
export const useGetGroupCodeDetail = (groupCode: string) => {
    return useQuery({
        queryKey: ['groupCodeDetail', groupCode],
        queryFn: () => getGroupCodeDetail(groupCode),
        enabled: !!groupCode && groupCode !== 'undefined' && groupCode !== 'create' && groupCode.trim() !== '',
        staleTime: 0,
        gcTime: 0,
        refetchOnMount: true,
    });
};

/**
 * 코드 상세 단건 조회 훅
 */
export const useGetCodeDetail = (no: string) => {
    return useQuery({
        queryKey: ['codeDetail', no],
        queryFn: () => getCodeDetail(no),
        enabled: !!no && no !== 'undefined' && no.trim() !== '',
        staleTime: 0, // 항상 최신 데이터 가져오기
        gcTime: 0, // 캐시 시간 0으로 설정 (이전 cacheTime)
        refetchOnMount: true, // 마운트 시 항상 리프레시
    });
};

