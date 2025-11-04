import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    useIseCodeManagementApi,
    GetCodeGroupListParams,
    GetCodeGroupDetailParams,
    InsertCodeGroupParams,
    UpdateCodeGroupParams,
    GetCodeListParams,
    GetCodeDetailParams,
    InsertCodeParams,
    UpdateCodeParams,
} from '../api/codeManagement';

/**
 * ISE 코드 관리 React Query Hooks
 */

// Query Keys
export const CODE_MANAGEMENT_KEYS = {
    all: ['ise', 'codeManagement'] as const,
    codeGroups: () => [...CODE_MANAGEMENT_KEYS.all, 'codeGroups'] as const,
    codeGroupList: (params?: GetCodeGroupListParams) => [...CODE_MANAGEMENT_KEYS.codeGroups(), 'list', params] as const,
    codeGroupDetail: (codeGrpSeq: string | number) => [...CODE_MANAGEMENT_KEYS.codeGroups(), 'detail', codeGrpSeq] as const,
    codes: () => [...CODE_MANAGEMENT_KEYS.all, 'codes'] as const,
    codeList: (params?: GetCodeListParams) => [...CODE_MANAGEMENT_KEYS.codes(), 'list', params] as const,
    codeDetail: (cdSeq: string | number) => [...CODE_MANAGEMENT_KEYS.codes(), 'detail', cdSeq] as const,
};

// ============================================================================
// 코드 그룹 Queries
// ============================================================================

/**
 * 코드 그룹 목록 조회 Query
 */
export const useGetCodeGroupList = (params: GetCodeGroupListParams = {}) => {
    const { getCodeGroupList } = useIseCodeManagementApi();

    return useQuery({
        queryKey: CODE_MANAGEMENT_KEYS.codeGroupList(params),
        queryFn: () => getCodeGroupList(params),
        refetchOnWindowFocus: false, // 포커스 시 자동 refetch 비활성화
        refetchOnReconnect: false, // 재연결 시 자동 refetch 비활성화
        staleTime: 5 * 60 * 1000, // 5분간 캐시 유지
    });
};

/**
 * 코드 그룹 상세 조회 Query
 */
export const useGetCodeGroupDetail = (codeGrpSeq: string | number) => {
    const { getCodeGroupDetail } = useIseCodeManagementApi();

    return useQuery({
        queryKey: CODE_MANAGEMENT_KEYS.codeGroupDetail(codeGrpSeq),
        queryFn: () => getCodeGroupDetail({ codeGrpSeq }),
        enabled: !!codeGrpSeq, // codeGrpSeq가 있을 때만 실행
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        staleTime: 5 * 60 * 1000,
    });
};

/**
 * 코드 그룹 삽입 Mutation
 */
export const useInsertCodeGroup = () => {
    const { insertCodeGroup } = useIseCodeManagementApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertCodeGroupParams) => insertCodeGroup(params),
        onSuccess: () => {
            // 코드 그룹 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: CODE_MANAGEMENT_KEYS.codeGroups() });
        },
    });
};

/**
 * 코드 그룹 수정 Mutation
 */
export const useUpdateCodeGroup = () => {
    const { updateCodeGroup } = useIseCodeManagementApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateCodeGroupParams) => updateCodeGroup(params),
        onSuccess: (_, variables) => {
            // 코드 그룹 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: CODE_MANAGEMENT_KEYS.codeGroups() });
            // 해당 상세 캐시 무효화
            queryClient.invalidateQueries({ 
                queryKey: CODE_MANAGEMENT_KEYS.codeGroupDetail(variables.codeGrpSeq) 
            });
        },
    });
};

// ============================================================================
// 코드 상세 Queries
// ============================================================================

/**
 * 코드 목록 조회 Query
 */
export const useGetCodeList = (params: GetCodeListParams = {}) => {
    const { getCodeList } = useIseCodeManagementApi();

    return useQuery({
        queryKey: CODE_MANAGEMENT_KEYS.codeList(params),
        queryFn: () => getCodeList(params),
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        staleTime: 5 * 60 * 1000,
    });
};

/**
 * 코드 상세 조회 Query
 */
export const useGetCodeDetail = (cdSeq: string | number) => {
    const { getCodeDetail } = useIseCodeManagementApi();

    return useQuery({
        queryKey: CODE_MANAGEMENT_KEYS.codeDetail(cdSeq),
        queryFn: () => getCodeDetail({ cdSeq }),
        enabled: !!cdSeq, // cdSeq가 있을 때만 실행
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        staleTime: 5 * 60 * 1000,
    });
};

/**
 * 코드 삽입 Mutation
 */
export const useInsertCode = () => {
    const { insertCode } = useIseCodeManagementApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertCodeParams) => insertCode(params),
        onSuccess: () => {
            // 코드 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: CODE_MANAGEMENT_KEYS.codes() });
        },
    });
};

/**
 * 코드 수정 Mutation
 */
export const useUpdateCode = () => {
    const { updateCode } = useIseCodeManagementApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateCodeParams) => updateCode(params),
        onSuccess: (_, variables) => {
            // 코드 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: CODE_MANAGEMENT_KEYS.codes() });
            // 해당 상세 캐시 무효화
            queryClient.invalidateQueries({ 
                queryKey: CODE_MANAGEMENT_KEYS.codeDetail(variables.cdSeq) 
            });
        },
    });
};

// ============================================================================
// 엑셀 다운로드
// ============================================================================

/**
 * 코드 목록 엑셀 다운로드 Mutation
 */
export const useDownExcelCodeList = () => {
    const { downExcelCodeList } = useIseCodeManagementApi();

    return useMutation({
        mutationFn: () => downExcelCodeList(),
        onSuccess: (blob) => {
            // 파일 다운로드 처리
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `코드목록_${new Date().getTime()}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        },
    });
};

