'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    useIseMemberApi,
    type GetAdminListParams,
    type GetCMSExpertListParams,
    type GetCMSExpertDetailParams,
    type GetCMSExpertHistoryListParams,
    type UpdateCMSExpertListParams,
    type DownExcelCMSExpertListParams,
} from '../api/member';

/**
 * ISE CMS 회원관리 React Query Hooks
 */

// ============================================================================
// Query Keys
// ============================================================================

export const memberKeys = {
    all: ['ise', 'member'] as const,
    admins: (params?: GetAdminListParams) => [...memberKeys.all, 'admins', params] as const,
    experts: (params?: GetCMSExpertListParams) => [...memberKeys.all, 'experts', params] as const,
    expertDetail: (params: GetCMSExpertDetailParams) => [...memberKeys.all, 'expert', params] as const,
    expertHistories: (params: GetCMSExpertHistoryListParams) => [...memberKeys.all, 'expertHistories', params] as const,
};

// ============================================================================
// Queries
// ============================================================================

/**
 * 관리자 목록 조회 Query
 */
export const useGetAdminList = (params?: GetAdminListParams) => {
    const { getAdminList } = useIseMemberApi();

    return useQuery({
        queryKey: memberKeys.admins(params),
        queryFn: () => getAdminList(params),
    });
};

/**
 * 전문가 목록 조회 Query
 */
export const useGetCMSExpertList = (params?: GetCMSExpertListParams) => {
    const { getCMSExpertList } = useIseMemberApi();

    return useQuery({
        queryKey: memberKeys.experts(params),
        queryFn: () => getCMSExpertList(params),
    });
};

/**
 * 전문가 상세 조회 Query
 */
export const useGetCMSExpertDetail = (params: GetCMSExpertDetailParams) => {
    const { getCMSExpertDetail } = useIseMemberApi();

    return useQuery({
        queryKey: memberKeys.expertDetail(params),
        queryFn: () => getCMSExpertDetail(params),
        enabled: !!params.expSeq,
    });
};

/**
 * 전문가 이력 목록 조회 Query
 */
export const useGetCMSExpertHistoryList = (params: GetCMSExpertHistoryListParams, enabled = true) => {
    const { getCMSExpertHistoryList } = useIseMemberApi();

    return useQuery({
        queryKey: memberKeys.expertHistories(params),
        queryFn: () => getCMSExpertHistoryList(params),
        enabled: enabled && !!params.expertId,
    });
};

// ============================================================================
// Mutations
// ============================================================================

/**
 * 전문가 목록 수정 Mutation
 */
export const useUpdateCMSExpertList = () => {
    const { updateCMSExpertList } = useIseMemberApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateCMSExpertListParams) => updateCMSExpertList(params),
        onSuccess: async (data, variables) => {
            // 전문가 목록 쿼리 무효화 및 즉시 refetch
            await queryClient.invalidateQueries({ queryKey: memberKeys.experts() });
            await queryClient.refetchQueries({ queryKey: memberKeys.experts() });
            
            // 해당 전문가 상세 쿼리 무효화
            // expertId를 expSeq number로 변환
            const expSeq = parseInt(variables.expertId, 10);
            if (!isNaN(expSeq)) {
                queryClient.invalidateQueries({
                    queryKey: memberKeys.expertDetail({ expSeq }),
                });
            }
            // 전문가 이력 쿼리 무효화
            queryClient.invalidateQueries({
                queryKey: memberKeys.expertHistories({ expertId: variables.expertId }),
            });
        },
    });
};

/**
 * 전문가 목록 엑셀 다운로드 Mutation
 */
export const useDownExcelCMSExpertList = () => {
    const { downExcelCMSExpertList } = useIseMemberApi();

    return useMutation({
        mutationFn: (params?: DownExcelCMSExpertListParams) => downExcelCMSExpertList(params),
        onSuccess: (blob) => {
            console.log('📥 엑셀 다운로드 성공, Blob 크기:', blob.size, 'bytes');
            
            // Blob 타입 확인
            if (blob.type && blob.type.includes('application/json')) {
                console.error('❌ JSON 응답을 받았습니다. 엑셀 파일이 아닙니다.');
                // JSON 에러 메시지 읽기
                blob.text().then(text => {
                    console.error('에러 내용:', text);
                });
                return;
            }

            // Blob을 다운로드
            const url = window.URL.createObjectURL(new Blob([blob], { 
                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
            }));
            const link = document.createElement('a');
            link.href = url;
            
            const today = new Date();
            const dateStr = today.getFullYear() + 
                String(today.getMonth() + 1).padStart(2, '0') + 
                String(today.getDate()).padStart(2, '0');
            link.download = `Expert_List_${dateStr}.xlsx`;
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // 약간의 지연 후 URL 해제
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
            }, 100);
            
            console.log('✅ 엑셀 파일 다운로드 완료');
        },
        onError: (error) => {
            console.error('❌ 엑셀 다운로드 실패:', error);
        },
    });
};



