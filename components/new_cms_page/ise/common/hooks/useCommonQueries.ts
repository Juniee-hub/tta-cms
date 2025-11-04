'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    useIseCmsCommonApi,
    type DownCMSFileParams,
    type GetCMSCommonCodeListParams,
    type GetCMSFileListParams,
    type InsertRejectReasonParams,
} from '../api';

/**
 * ISE CMS 공통 API React Query Hooks
 */

// ============================================================================
// Query Keys
// ============================================================================

export const commonKeys = {
    all: ['ise', 'common'] as const,
    codes: (params?: GetCMSCommonCodeListParams) => [...commonKeys.all, 'codes', params] as const,
    files: (params: GetCMSFileListParams) => [...commonKeys.all, 'files', params] as const,
};

// ============================================================================
// Queries
// ============================================================================

/**
 * 공통 코드 목록 조회 Query
 * 
 * @param params - codeGrpSeq (코드 그룹 시퀀스)
 */
export const useGetCMSCommonCodeList = (params: GetCMSCommonCodeListParams) => {
    const { getCMSCommonCodeList } = useIseCmsCommonApi();

    return useQuery({
        queryKey: commonKeys.codes(params),
        queryFn: () => getCMSCommonCodeList(params),
        enabled: !!params.codeGrpSeq,
        staleTime: 5 * 60 * 1000, // 5분
        gcTime: 10 * 60 * 1000, // 10분
    });
};

/**
 * 파일 목록 조회 Query
 * 
 * @param params - fileId (파일 ID)
 */
export const useGetCMSFileList = (params: GetCMSFileListParams) => {
    const { getCMSFileList } = useIseCmsCommonApi();

    return useQuery({
        queryKey: commonKeys.files(params),
        queryFn: () => getCMSFileList(params),
        enabled: !!params.fileId,
    });
};

// ============================================================================
// Mutations
// ============================================================================

/**
 * 파일 다운로드 Mutation
 * 
 * @param params - fileId, groupId, type (board/common/boardZip/commonZip), boardId (type이 boardZip일 경우 필수)
 */
export const useDownCMSFile = () => {
    const { downCMSFile } = useIseCmsCommonApi();

    return useMutation({
        mutationFn: (params: DownCMSFileParams & { fileName?: string }) => downCMSFile(params),
        onSuccess: (data, variables) => {
            // Blob을 다운로드
            const url = window.URL.createObjectURL(data.blob);
            const link = document.createElement('a');
            link.href = url;
            
            // 파일명 결정: 
            // 1. 수동으로 전달된 fileName 사용
            // 2. Content-Disposition 헤더에서 추출한 파일명 사용
            // 3. 둘 다 없으면 기본 파일명 생성
            let fileName = variables.fileName || data.filename;
            if (!fileName || fileName === 'download') {
                const timestamp = new Date().toISOString().split('T')[0];
                fileName = `${variables.type}_${timestamp}`;
                if (variables.type.includes('Zip')) {
                    fileName += '.zip';
                }
            }
            
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // URL 해제 (약간의 지연 후)
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
            }, 100);
            
            console.log('✅ 파일 다운로드 완료:', fileName);
        },
        onError: (error) => {
            console.error('❌ 파일 다운로드 실패:', error);
        },
    });
};

/**
 * 반려 사유 삽입 Mutation
 * 
 * @param params - targetKey(required), rejectReason(required), 기타 선택 필드들
 */
export const useInsertRejectReason = () => {
    const { insertRejectReason } = useIseCmsCommonApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertRejectReasonParams) => insertRejectReason(params),
        onSuccess: () => {
            // 필요한 경우 관련 쿼리 무효화
            queryClient.invalidateQueries({ queryKey: commonKeys.all });
        },
    });
};



