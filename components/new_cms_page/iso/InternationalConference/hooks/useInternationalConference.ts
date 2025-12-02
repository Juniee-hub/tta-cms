import { useMutation, useQuery, useQueryClient, UseQueryOptions } from '@tanstack/react-query';
import { internationalConferenceApi, InternationalMeetingListParams, DownloadExcelParams, InternationalMeetingListResponse, InsertInternationalMeetingParams } from '../api/internationalConference';

// 국제회의 목록 조회 Hook
export const useInternationalMeetingList = (
    params?: InternationalMeetingListParams,
    options?: UseQueryOptions<InternationalMeetingListResponse['result'], Error>
) => {
    return useQuery<InternationalMeetingListResponse['result']>({
        queryKey: ['internationalMeetingList', params],
        queryFn: () => internationalConferenceApi.getInternationalMeetingList(params),
        staleTime: 1000 * 60 * 5, // 5분
        retry: 1,
        ...options,
    });
};

// 국제 회의 일정 엑셀 다운로드 Hook (파라미터 없음)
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

                const fileName = `국제회의일정_${new Date().toISOString().split('T')[0]}.xlsx`;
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
        onError: async (error: any) => {
            console.error('❌ [useDownloadInternationalMeetingScheduleExcel] 엑셀 다운로드 실패:', error);
            console.error('  - 에러 전체:', error);
            console.error('  - 응답 상태:', error.response?.status);
            console.error('  - 응답 데이터:', error.response?.data);

            // Blob 형태의 에러 응답 파싱
            let errorMessage = '엑셀 다운로드에 실패했습니다.';
            if (error.response?.data instanceof Blob) {
                try {
                    const text = await error.response.data.text();
                    console.error('  - Blob 에러 내용:', text);
                    const errorData = JSON.parse(text);
                    if (errorData.message) {
                        errorMessage = `엑셀 다운로드에 실패했습니다.\n\n오류: ${errorData.message}`;
                    }
                } catch (e) {
                    console.error('  - Blob 파싱 실패:', e);
                }
            } else if (error.response?.data?.message) {
                errorMessage = `엑셀 다운로드에 실패했습니다.\n\n오류: ${error.response.data.message}`;
            }

            alert(errorMessage);
        },
    });
};

// 국제 표준화 위원회 엑셀 다운로드 Hook (검색 조건 포함)
export const useDownloadInternationalStandardMeetingExcel = () => {
    return useMutation({
        mutationFn: (params?: DownloadExcelParams) => internationalConferenceApi.downloadInternationalStandardMeetingExcelList(params),
        onSuccess: (blob: Blob) => {
            console.log('📥 [useDownloadInternationalStandardMeetingExcel] onSuccess 시작');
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

                const fileName = `국제표준화위원회_${new Date().toISOString().split('T')[0]}.xlsx`;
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
        onError: async (error: any) => {
            console.error('❌ [useDownloadInternationalStandardMeetingExcel] 엑셀 다운로드 실패:', error);
            console.error('  - 에러 전체:', error);
            console.error('  - 응답 상태:', error.response?.status);
            console.error('  - 응답 데이터:', error.response?.data);

            // Blob 형태의 에러 응답 파싱
            let errorMessage = '엑셀 다운로드에 실패했습니다.';
            if (error.response?.data instanceof Blob) {
                try {
                    const text = await error.response.data.text();
                    console.error('  - Blob 에러 내용:', text);
                    const errorData = JSON.parse(text);
                    if (errorData.message) {
                        errorMessage = `엑셀 다운로드에 실패했습니다.\n\n오류: ${errorData.message}`;
                    }
                } catch (e) {
                    console.error('  - Blob 파싱 실패:', e);
                }
            } else if (error.response?.data?.message) {
                errorMessage = `엑셀 다운로드에 실패했습니다.\n\n오류: ${error.response.data.message}`;
            }

            alert(errorMessage);
        },
    });
};

// 국제회의 상세 조회 Hook
export const useInternationalMeetingDetail = (no: string | number, enabled: boolean = true) => {
    return useQuery({
        queryKey: ['internationalMeetingDetail', no],
        queryFn: () => internationalConferenceApi.getInternationalMeetingDetail({ no }),
        enabled: enabled && !!no,
        staleTime: 1000 * 60 * 5, // 5분
        retry: 1,
    });
};

// 국제회의 등록/수정 Hook
export const useInsertInternationalMeeting = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertInternationalMeetingParams) => internationalConferenceApi.insertInternationalMeeting(params),
        onSuccess: (data, variables) => {
            console.log('📝 [useInsertInternationalMeeting] API 응답:', data);
            const isCreate = !variables.no;

            // resultMsg 확인하여 실제 성공 여부 판단
            const resultMsg = data?.result?.resultMsg || '';
            const isSuccess = data.status === 200 &&
                resultMsg &&
                !resultMsg.includes('오류') &&
                !resultMsg.includes('실패') &&
                !resultMsg.toLowerCase().includes('error') &&
                !resultMsg.toLowerCase().includes('fail');

            if (isSuccess) {
                console.log('✅ [useInsertInternationalMeeting] 성공');
                // 목록 캐시 무효화
                queryClient.invalidateQueries({ queryKey: ['internationalMeetingList'] });
                if (!isCreate && variables.no) {
                    queryClient.invalidateQueries({ queryKey: ['internationalMeetingDetail', variables.no] });
                }
            } else {
                console.error('❌ [useInsertInternationalMeeting] API 오류 응답:', resultMsg);
            }
        },
        onError: (error: any) => {
            console.error('❌ [useInsertInternationalMeeting] 네트워크 오류:', error);
        },
    });
};

