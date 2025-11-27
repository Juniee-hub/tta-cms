'use client';

import { useMutation, useQuery, useQueryClient, UseQueryOptions } from '@tanstack/react-query';
import domesticConferenceApi, {
    DomesticMeetingListParams,
    DownloadExcelParams,
    UpdateDomesticMeetingParams,
    MeetingContributionListParams,
    InsertContributionParams,
    UpdateContributionParams,
    DeleteContributionParams,
    InsertMeetingAgendaParams,
    UpdateMeetingAgendaParams,
    DeleteMeetingAgendaParams,
    DeleteMeetingResultParams,
    DomesticMeetingListResponse,
} from '../api/domesticConference';

// 국내회의 목록 조회 훅
export const useDomesticMeetingList = (
    params?: DomesticMeetingListParams,
    options?: UseQueryOptions<DomesticMeetingListResponse['result'], Error>
) => {
    return useQuery<DomesticMeetingListResponse['result']>({
        queryKey: ['domesticConference', 'meetingList', params],
        queryFn: () => domesticConferenceApi.getDomesticMeetingList(params),
        staleTime: 1000 * 60 * 5, // 5분
        ...options,
    });
};

// 국내회의 목록 엑셀 다운로드 훅
export const useDownloadDomesticMeetingExcel = () => {
    return useMutation({
        mutationFn: (params?: DownloadExcelParams) => domesticConferenceApi.downloadDomesticMeetingExcelList(params),
        onSuccess: (blob: Blob) => {
            console.log('📥 [useDownloadDomesticMeetingExcel] onSuccess 시작');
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

                const fileName = `국내회의목록_${new Date().toISOString().split('T')[0]}.xlsx`;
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
            console.error('❌ [useDownloadDomesticMeetingExcel] 엑셀 다운로드 실패:', error);
            alert('엑셀 다운로드에 실패했습니다.');
        },
    });
};

// 국내회의 상세 조회 훅
export const useDomesticMeetingDetail = (no: string | number | undefined, enabled: boolean = true) => {
    return useQuery({
        queryKey: ['domesticConference', 'detail', no],
        queryFn: () => domesticConferenceApi.getDomesticMeetingDetail(no!),
        enabled: enabled && !!no,
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 국내회의 수정 훅
export const useUpdateDomesticMeeting = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateDomesticMeetingParams) => domesticConferenceApi.updateDomesticMeeting(params),
        onSuccess: (data, variables) => {
            console.log('📝 [useUpdateDomesticMeeting] API 응답:', data);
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
                console.log('✅ [useUpdateDomesticMeeting] 성공');
                alert(resultMsg || (isCreate ? '회의 정보가 등록되었습니다.' : '회의 정보가 수정되었습니다.'));

                // 목록 및 상세 정보 캐시 무효화
                queryClient.invalidateQueries({ queryKey: ['domesticConference', 'meetingList'] });
                if (!isCreate) {
                    queryClient.invalidateQueries({ queryKey: ['domesticConference', 'detail', variables.no] });
                }
            } else {
                console.error('❌ [useUpdateDomesticMeeting] API 오류 응답:', resultMsg);
                alert(resultMsg || (isCreate ? '회의 정보 등록에 실패했습니다.' : '회의 정보 수정에 실패했습니다.'));
            }
        },
        onError: (error: any) => {
            console.error('❌ [useUpdateDomesticMeeting] 네트워크 오류:', error);
            const errorMsg = error?.response?.data?.result?.resultMsg || error?.message || '회의 정보 처리 중 오류가 발생했습니다.';
            alert(errorMsg);
        },
    });
};

// 회의 안건 조회 훅
export const useMeetingAgenda = (no: string | number | undefined, enabled: boolean = true) => {
    return useQuery({
        queryKey: ['domesticConference', 'agenda', no],
        queryFn: () => domesticConferenceApi.getMeetingAgenda(no!),
        enabled: enabled && !!no,
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 회의 기고서 목록 조회 훅
export const useMeetingContributionList = (params: MeetingContributionListParams, enabled: boolean = true) => {
    return useQuery({
        queryKey: ['domesticConference', 'contributionList', params],
        queryFn: () => domesticConferenceApi.getMeetingContributionList(params),
        enabled: enabled && !!params.tbCbConfRef,
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 기고서 상세 조회 훅
export const useContributionDetails = (no: string | number | undefined, enabled: boolean = true) => {
    return useQuery({
        queryKey: ['domesticConference', 'contributionDetail', no],
        queryFn: () => domesticConferenceApi.getContributionDetails(no!),
        enabled: enabled && !!no,
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 회의 결과 목록 조회 훅
export const useMeetingResultList = (no: string | number | undefined, enabled: boolean = true) => {
    return useQuery({
        queryKey: ['domesticConference', 'resultList', no],
        queryFn: () => domesticConferenceApi.getMeetingResultList(no!),
        enabled: enabled && !!no,
        staleTime: 1000 * 60 * 5, // 5분
    });
};

// 기고서 삽입 훅
export const useInsertContribution = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertContributionParams) => domesticConferenceApi.insertContribution(params),
        onSuccess: (data, variables) => {
            console.log('✅ [useInsertContribution] 등록 완료');
            alert('기고서가 등록되었습니다.');

            // 기고서 목록 캐시 무효화
            queryClient.invalidateQueries({
                queryKey: ['domesticConference', 'contributionList', { tbCbConfRef: variables.tbCbConfRef }]
            });
        },
        onError: (error) => {
            console.error('❌ [useInsertContribution] 등록 실패:', error);
            alert('기고서 등록에 실패했습니다.');
        },
    });
};

// 기고서 수정 훅
export const useUpdateContribution = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateContributionParams) => domesticConferenceApi.updateContribution(params),
        onSuccess: (data, variables) => {
            console.log('✅ [useUpdateContribution] 수정 완료');
            alert('기고서가 수정되었습니다.');

            // 기고서 목록 및 상세 캐시 무효화
            queryClient.invalidateQueries({
                queryKey: ['domesticConference', 'contributionList', { tbCbConfRef: variables.tbCbConfRef }]
            });
            queryClient.invalidateQueries({
                queryKey: ['domesticConference', 'contributionDetail', variables.no]
            });
        },
        onError: (error) => {
            console.error('❌ [useUpdateContribution] 수정 실패:', error);
            alert('기고서 수정에 실패했습니다.');
        },
    });
};

// 기고서 삭제 훅
export const useDeleteContribution = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: DeleteContributionParams) => domesticConferenceApi.deleteContribution(params),
        onSuccess: (data) => {
            console.log('✅ [useDeleteContribution] 삭제 완료');
            alert(data.result?.resultMsg || '기고서가 삭제되었습니다.');

            // 기고서 목록 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['domesticConference', 'contributionList'] });
        },
        onError: (error) => {
            console.error('❌ [useDeleteContribution] 삭제 실패:', error);
            alert('기고서 삭제에 실패했습니다.');
        },
    });
};

// 회의 안건 삽입 훅
export const useInsertMeetingAgenda = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: InsertMeetingAgendaParams) => domesticConferenceApi.insertMeetingAgenda(params),
        onSuccess: (data, variables) => {
            console.log('✅ [useInsertMeetingAgenda] 등록 완료');
            alert(data.result?.resultMsg || '회의 안건이 등록되었습니다.');

            // 회의 안건 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['domesticConference', 'agenda', variables.no] });
        },
        onError: (error) => {
            console.error('❌ [useInsertMeetingAgenda] 등록 실패:', error);
            alert('회의 안건 등록에 실패했습니다.');
        },
    });
};

// 회의 안건 수정 훅
export const useUpdateMeetingAgenda = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: UpdateMeetingAgendaParams) => domesticConferenceApi.updateMeetingAgenda(params),
        onSuccess: (data, variables) => {
            console.log('✅ [useUpdateMeetingAgenda] 수정 완료');
            alert(data.result?.resultMsg || '회의 안건이 수정되었습니다.');

            // 회의 안건 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['domesticConference', 'agenda', variables.no] });
        },
        onError: (error) => {
            console.error('❌ [useUpdateMeetingAgenda] 수정 실패:', error);
            alert('회의 안건 수정에 실패했습니다.');
        },
    });
};

// 회의 안건 삭제 훅
export const useDeleteMeetingAgenda = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: DeleteMeetingAgendaParams) => domesticConferenceApi.deleteMeetingAgenda(params),
        onSuccess: (data, variables) => {
            console.log('✅ [useDeleteMeetingAgenda] 삭제 완료');
            alert(data.result?.resultMsg || '회의 안건이 삭제되었습니다.');

            // 회의 안건 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['domesticConference', 'agenda', variables.no] });
        },
        onError: (error) => {
            console.error('❌ [useDeleteMeetingAgenda] 삭제 실패:', error);
            alert('회의 안건 삭제에 실패했습니다.');
        },
    });
};

// 회의 결과 삭제 훅
export const useDeleteMeetingResult = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (params: DeleteMeetingResultParams) => domesticConferenceApi.deleteMeetingResult(params),
        onSuccess: (data, variables) => {
            console.log('✅ [useDeleteMeetingResult] 삭제 완료');
            alert(data.result?.resultMsg || '회의 결과가 삭제되었습니다.');

            // 회의 결과 캐시 무효화
            queryClient.invalidateQueries({ queryKey: ['domesticConference', 'resultList', variables.no] });
        },
        onError: (error) => {
            console.error('❌ [useDeleteMeetingResult] 삭제 실패:', error);
            alert('회의 결과 삭제에 실패했습니다.');
        },
    });
};
