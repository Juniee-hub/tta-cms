'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import siteManagementApi, {
    GetContentListParams,
    GetContentDetailsParams,
    InsertContentParams,
    UpdateContentParams,
    DeleteContentParams,
    GetPopupListParams,
    GetPopupDetailsParams,
    InsertPopupParams,
    UpdatePopupParams,
    DeletePopupParams,
} from '../api/siteManagement';

// ============ 컨텐츠 (Carousel Text / Banner) Hook ============

// 컨텐츠 목록 조회 훅
export const useContentList = (params: GetContentListParams) => {
    return useQuery({
        queryKey: ['siteManagement', 'contentList', params],
        queryFn: () => siteManagementApi.getContentList(params),
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 컨텐츠 상세 조회 훅
export const useContentDetails = (params: GetContentDetailsParams, enabled: boolean = true) => {
    return useQuery({
        queryKey: ['siteManagement', 'contentDetail', params.bannerId],
        queryFn: () => siteManagementApi.getContentDetails(params),
        enabled: enabled && !!params.bannerId,
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 컨텐츠 삽입 훅
export const useInsertContent = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertContentParams) => siteManagementApi.insertContent(params),
        onSuccess: (data) => {
            console.log('✅ [useInsertContent] 등록 완료');
            alert(data.result?.resultMsg || '컨텐츠가 등록되었습니다.');

            // 컨텐츠 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['siteManagement', 'contentList'] });
        },
        onError: (error) => {
            console.error('❌ [useInsertContent] 등록 실패:', error);
            alert('컨텐츠 등록에 실패했습니다.');
        },
    });
};

// 컨텐츠 수정 훅
export const useUpdateContent = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateContentParams) => siteManagementApi.updateContent(params),
        onSuccess: (data, variables) => {
            console.log('✅ [useUpdateContent] 수정 완료');
            alert(data.result?.resultMsg || '컨텐츠가 수정되었습니다.');

            // 컨텐츠 목록 및 상세 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['siteManagement', 'contentList'] });
            queryClient.invalidateQueries({ queryKey: ['siteManagement', 'contentDetail', variables.bannerId] });
        },
        onError: (error) => {
            console.error('❌ [useUpdateContent] 수정 실패:', error);
            alert('컨텐츠 수정에 실패했습니다.');
        },
    });
};

// 컨텐츠 삭제 훅
export const useDeleteContent = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: DeleteContentParams) => siteManagementApi.deleteContent(params),
        onSuccess: (data) => {
            console.log('✅ [useDeleteContent] 삭제 완료');
            alert(data.result?.resultMsg || '컨텐츠가 삭제되었습니다.');

            // 컨텐츠 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['siteManagement', 'contentList'] });
        },
        onError: (error) => {
            console.error('❌ [useDeleteContent] 삭제 실패:', error);
            alert('컨텐츠 삭제에 실패했습니다.');
        },
    });
};

// ============ 팝업 Hook ============

// 팝업 목록 조회 훅
export const usePopupList = (params: GetPopupListParams) => {
    return useQuery({
        queryKey: ['siteManagement', 'popupList', params],
        queryFn: () => siteManagementApi.getPopupList(params),
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 팝업 상세 조회 훅
export const usePopupDetails = (params: GetPopupDetailsParams, enabled: boolean = true) => {
    return useQuery({
        queryKey: ['siteManagement', 'popupDetail', params.popupId],
        queryFn: () => siteManagementApi.getPopupDetails(params),
        enabled: enabled && !!params.popupId,
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 팝업 삽입 훅
export const useInsertPopup = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertPopupParams) => siteManagementApi.insertPopup(params),
        onSuccess: (data) => {
            console.log('✅ [useInsertPopup] 등록 완료');
            alert(data.result?.resultMsg || '팝업이 등록되었습니다.');

            // 팝업 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['siteManagement', 'popupList'] });
        },
        onError: (error) => {
            console.error('❌ [useInsertPopup] 등록 실패:', error);
            alert('팝업 등록에 실패했습니다.');
        },
    });
};

// 팝업 수정 훅
export const useUpdatePopup = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdatePopupParams) => siteManagementApi.updatePopup(params),
        onSuccess: (data, variables) => {
            console.log('✅ [useUpdatePopup] 수정 완료');
            alert(data.result?.resultMsg || '팝업이 수정되었습니다.');

            // 팝업 목록 및 상세 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['siteManagement', 'popupList'] });
            queryClient.invalidateQueries({ queryKey: ['siteManagement', 'popupDetail', variables.popupId] });
        },
        onError: (error) => {
            console.error('❌ [useUpdatePopup] 수정 실패:', error);
            alert('팝업 수정에 실패했습니다.');
        },
    });
};

// 팝업 삭제 훅
export const useDeletePopup = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: DeletePopupParams) => siteManagementApi.deletePopup(params),
        onSuccess: (data) => {
            console.log('✅ [useDeletePopup] 삭제 완료');
            alert(data.result?.resultMsg || '팝업이 삭제되었습니다.');

            // 팝업 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['siteManagement', 'popupList'] });
        },
        onError: (error) => {
            console.error('❌ [useDeletePopup] 삭제 실패:', error);
            alert('팝업 삭제에 실패했습니다.');
        },
    });
};

