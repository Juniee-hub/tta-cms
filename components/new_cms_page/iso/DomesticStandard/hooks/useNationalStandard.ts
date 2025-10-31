'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import nationalStandardApi, {
    NationalStandardListParams,
    DownloadExcelParams,
} from '../api/nationalStandard';

// 국가표준관리 목록 조회 훅
export const useNationalStandardList = (params?: NationalStandardListParams) => {
    return useQuery({
        queryKey: ['nationalStandard', 'list', params],
        queryFn: () => nationalStandardApi.getNationalStandardList(params),
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 국가표준관리 엑셀 다운로드 훅
export const useDownloadNationalStandardExcel = () => {
    return useMutation({
        mutationFn: (params?: DownloadExcelParams) => nationalStandardApi.downloadNationalStandardExcel(params),
        onSuccess: (blob: Blob) => {
            console.log('📥 [useDownloadNationalStandardExcel] onSuccess 시작');
            console.log('  - Blob 크기:', blob.size, 'bytes');

            if (!blob || blob.size === 0) {
                console.error('❌ Blob 데이터가 없거나 비어있습니다');
                alert('다운로드 데이터를 받지 못했습니다.');
                return;
            }

            try {
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;

                const fileName = `국가표준관리목록_${new Date().toISOString().split('T')[0]}.xlsx`;
                link.download = fileName;

                document.body.appendChild(link);
                console.log('  - 다운로드 링크 클릭:', fileName);
                link.click();
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);

                console.log('✅ 엑셀 다운로드 완료:', fileName);
            } catch (error) {
                console.error('❌ 다운로드 처리 중 에러:', error);
                alert('파일 다운로드 중 오류가 발생했습니다.');
            }
        },
        onError: (error) => {
            console.error('❌ [useDownloadNationalStandardExcel] 엑셀 다운로드 실패:', error);
            alert('엑셀 다운로드에 실패했습니다.');
        },
    });
};

// 국가표준 삭제 훅
export const useDeleteNationalStandard = () => {
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: (no: number) => nationalStandardApi.deleteNationalStandard(no),
        onSuccess: (data) => {
            console.log('✅ [useDeleteNationalStandard] 삭제 완료');
            alert('국가표준이 삭제되었습니다.');
            
            // 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['nationalStandard', 'list'] });
        },
        onError: (error) => {
            console.error('❌ [useDeleteNationalStandard] 삭제 실패:', error);
            alert('국가표준 삭제에 실패했습니다.');
        },
    });
};

// 엑셀 업로드 훅
export const useUploadExcelFile = () => {
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: (file: File) => nationalStandardApi.uploadExcelFile(file),
        onSuccess: (data) => {
            console.log('✅ [useUploadExcelFile] 업로드 완료');
            alert('엑셀 파일이 업로드되었습니다.');
            
            // 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['nationalStandard', 'list'] });
        },
        onError: (error) => {
            console.error('❌ [useUploadExcelFile] 업로드 실패:', error);
            alert('엑셀 파일 업로드에 실패했습니다.');
        },
    });
};

