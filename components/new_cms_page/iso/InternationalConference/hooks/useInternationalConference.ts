import { useQuery } from '@tanstack/react-query';
import { internationalConferenceApi, InternationalMeetingListParams } from '../api/internationalConference';

// 국제회의 목록 조회 Hook
export const useInternationalMeetingList = (params?: InternationalMeetingListParams) => {
    return useQuery({
        queryKey: ['internationalMeetingList', params],
        queryFn: () => internationalConferenceApi.getInternationalMeetingList(params),
        staleTime: 1000 * 60 * 5, // 5분
        retry: 1,
    });
};

// 국제회의 상세 조회 Hook
export const useInternationalMeetingDetail = (no: string | number) => {
    return useQuery({
        queryKey: ['internationalMeetingDetail', no],
        queryFn: () => internationalConferenceApi.getInternationalMeetingDetail({ no }),
        enabled: !!no,
        staleTime: 1000 * 60 * 5, // 5분
        retry: 1,
    });
};

