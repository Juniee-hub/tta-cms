'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import internationalConferenceApi, {
    InternationalMeetingListParams,
    InterMeetingResultListParams,
    DownloadExcelParams,
} from '../api/internationalConference';

// 국제회의 목록 조회 훅
export const useInternationalMeetingList = (params?: InternationalMeetingListParams) => {
    return useQuery({
        queryKey: ['internationalConference', 'meetingList', params],
        queryFn: () => internationalConferenceApi.getInternationalMeetingList(params),
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 회의 결과 목록 조회 훅
export const useInterMeetingResultList = (params: InterMeetingResultListParams, enabled: boolean = true) => {
    return useQuery({
        queryKey: ['internationalConference', 'resultList', params.no, params],
        queryFn: () => internationalConferenceApi.getInterMeetingResultList(params),
        enabled: enabled && !!params.no,
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 국제회의 목록 엑셀 다운로드 훅
export const useDownloadInternationalMeetingExcel = () => {
    return useMutation({
        mutationFn: (params?: DownloadExcelParams) => internationalConferenceApi.downloadInternationalMeetingExcelList(params),
        onSuccess: (blob: Blob) => {
            console.log('📥 [useDownloadInternationalMeetingExcel] onSuccess 시작');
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

                const fileName = `국제회의목록_${new Date().toISOString().split('T')[0]}.xlsx`;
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
            console.error('❌ [useDownloadInternationalMeetingExcel] 엑셀 다운로드 실패:', error);
            alert('엑셀 다운로드에 실패했습니다.');
        },
    });
};

// 국제 회의 일정 목록 엑셀 다운로드 훅
export const useDownloadInternationalMeetingScheduleExcel = () => {
    return useMutation({
        mutationFn: () => internationalConferenceApi.downloadInternationalMeetingScheduleExcelList(),
        onSuccess: (blob: Blob) => {
            console.log('📥 [useDownloadInternationalMeetingScheduleExcel] onSuccess 시작');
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

                const fileName = `국제회의일정목록_${new Date().toISOString().split('T')[0]}.xlsx`;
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
            console.error('❌ [useDownloadInternationalMeetingScheduleExcel] 엑셀 다운로드 실패:', error);
            alert('엑셀 다운로드에 실패했습니다.');
        },
    });
};

