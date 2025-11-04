import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    useIseStandardOrgApi,
    GetStandardOrgListParams,
    GetStandardOrgDetailParams,
    InsertStandardOrgParams,
    UpdateStandardOrgParams,
} from '../api/codeManagement';

/**
 * ISE 활동표준화기구 React Query Hooks
 */

// Query Keys
export const STANDARD_ORG_KEYS = {
    all: ['ise', 'standardOrg'] as const,
    list: (params?: GetStandardOrgListParams) => [...STANDARD_ORG_KEYS.all, 'list', params] as const,
    detail: (seq: string | number) => [...STANDARD_ORG_KEYS.all, 'detail', seq] as const,
};

// ============================================================================
// 활동표준화기구 Queries
// ============================================================================

/**
 * 활동표준화기구 목록 조회 Query
 */
export const useGetStandardOrgList = (params: GetStandardOrgListParams = {}) => {
    const { getStandardOrgList } = useIseStandardOrgApi();

    return useQuery({
        queryKey: STANDARD_ORG_KEYS.list(params),
        queryFn: () => getStandardOrgList(params),
        refetchOnWindowFocus: false, // 포커스 시 자동 refetch 비활성화
        refetchOnReconnect: false, // 재연결 시 자동 refetch 비활성화
        staleTime: 5 * 60 * 1000, // 5분간 캐시 유지
    });
};

/**
 * 활동표준화기구 상세 조회 Query
 */
export const useGetStandardOrgDetail = (seq: string | number) => {
    const { getStandardOrgDetail } = useIseStandardOrgApi();

    return useQuery({
        queryKey: STANDARD_ORG_KEYS.detail(seq),
        queryFn: () => getStandardOrgDetail({ seq }),
        enabled: !!seq, // seq가 있을 때만 실행
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        staleTime: 5 * 60 * 1000,
    });
};

/**
 * 활동표준화기구 삽입 Mutation
 */
export const useInsertStandardOrg = () => {
    const { insertStandardOrg } = useIseStandardOrgApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertStandardOrgParams) => insertStandardOrg(params),
        onSuccess: () => {
            // 활동표준화기구 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: STANDARD_ORG_KEYS.all });
        },
    });
};

/**
 * 활동표준화기구 수정 Mutation
 */
export const useUpdateStandardOrg = () => {
    const { updateStandardOrg } = useIseStandardOrgApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateStandardOrgParams) => updateStandardOrg(params),
        onSuccess: (_, variables) => {
            // 활동표준화기구 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: STANDARD_ORG_KEYS.all });
            // 해당 상세 캐시 무효화
            queryClient.invalidateQueries({ 
                queryKey: STANDARD_ORG_KEYS.detail(variables.seq) 
            });
        },
    });
};

// ============================================================================
// 엑셀 다운로드
// ============================================================================

/**
 * 활동표준화기구 목록 엑셀 다운로드 Mutation
 */
export const useDownExcelStandardOrgList = () => {
    const { downExcelStandardOrgList } = useIseStandardOrgApi();

    return useMutation({
        mutationFn: () => downExcelStandardOrgList(),
        onSuccess: (blob) => {
            // 파일 다운로드 처리
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `활동표준화기구목록_${new Date().getTime()}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        },
        onError: (error: any) => {
            console.error('엑셀 다운로드 실패:', error);
            const errorMessage = error?.response?.data?.message || error?.message || '알 수 없는 오류';
            alert(`엑셀 다운로드에 실패했습니다.\n오류: ${errorMessage}\n\n관리자에게 문의해주세요.`);
        },
    });
};

