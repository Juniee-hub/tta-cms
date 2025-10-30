import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import memberApi, { MemberListParams, DownloadReasonPayload } from '../api/member';

// 회원 목록 조회 Hook
export const useMemberList = (params?: MemberListParams) => {
    // queryKey를 원시 값들로 구성하여 불필요한 리렌더링 방지
    const queryKey = [
        'memberList',
        params?.pageNumber ?? 0,
        params?.pageSize ?? 10,
        params?.searchValue1 ?? '0',
        params?.searchKeyword ?? '',
        params?.searchValue2 ?? '',
        params?.searchValue3 ?? '',
        params?.searchValue4 ?? '',
        params?.searchValue5 ?? '',
    ];

    return useQuery({
        queryKey,
        queryFn: () => memberApi.getMemberList(params),
        enabled: true,
        staleTime: 1000 * 60 * 5, // 5분간 캐시 유지
        gcTime: 1000 * 60 * 10, // 10분간 가비지 컬렉션 대기
    });
};

// 다운로드 사유 삽입 Hook
export const useInsertDownloadReason = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: DownloadReasonPayload) => memberApi.insertDownloadReason(payload),
        onSuccess: () => {
            // 성공 시 필요한 경우 추가 작업
            console.log('다운로드 사유 저장 완료');
        },
        onError: (error) => {
            // 에러 로깅
            console.error('다운로드 사유 저장 실패:', error);
        },
    });
};

export default memberApi;
