import { useMutation, useQuery } from '@tanstack/react-query';
import memberApi, { MemberListParams, DownloadReasonPayload } from '../api/member.api';

// 회원 목록 조회 Hook
export const useMemberList = (params?: MemberListParams) => {
    return useQuery({
        queryKey: ['memberList', params],
        queryFn: () => memberApi.getMemberList(params),
        enabled: true,
    });
};

// 다운로드 사유 삽입 Hook
export const useInsertDownloadReason = () => {
    return useMutation({
        mutationFn: (payload: DownloadReasonPayload) => memberApi.insertDownloadReason(payload),
    });
};

export default memberApi;
