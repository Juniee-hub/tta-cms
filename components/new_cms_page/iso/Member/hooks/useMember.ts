import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import memberApi, {
    MemberListParams,
    MemberDetailParams,
    DownloadMemberExcelParams,
    ExpertCommitteeHistoryParams,
} from '../api/member';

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

// 회원 상세 조회 Hook
export const useMemberDetail = (params: MemberDetailParams, enabled: boolean = true) => {
    return useQuery({
        queryKey: ['memberDetail', params.no],
        queryFn: () => memberApi.getMemberDetail(params),
        enabled: enabled && !!params.no, // no가 있을 때만 쿼리 실행
        staleTime: 0, // 항상 최신 데이터 가져오기
        gcTime: 0, // 캐시 시간 0으로 설정
        refetchOnMount: true, // 마운트 시 항상 리프레시
    });
};

// 엑셀 다운로드 Hook
export const useDownloadMemberExcel = () => {
    return useMutation({
        mutationFn: (params?: DownloadMemberExcelParams) => memberApi.downloadMemberExcelList(params),
        onSuccess: (blob: Blob) => {
            console.log('📥 [useDownloadMemberExcel] onSuccess 시작');
            console.log('  - Blob:', blob);
            console.log('  - Blob 크기:', blob.size, 'bytes');
            console.log('  - Blob 타입:', blob.type);
            
            // 데이터 검증
            if (!blob || blob.size === 0) {
                console.error('❌ Blob 데이터가 없거나 비어있습니다');
                alert('다운로드 데이터를 받지 못했습니다.');
                return;
            }

            try {
                // Blob을 바로 다운로드 (이미 바이너리 형태로 받았으므로 변환 불필요)
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                
                // 파일명 생성 (현재 날짜 포함)
                const fileName = `회원목록_${new Date().toISOString().split('T')[0]}.xlsx`;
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
            console.error('❌ [useDownloadMemberExcel] 엑셀 다운로드 실패:', error);
            alert('엑셀 다운로드에 실패했습니다.');
        },
    });
};

// 전문 위원회 이력 조회 Hook
export const useExpertCommitteeHistoryList = (params: ExpertCommitteeHistoryParams, enabled: boolean = true) => {
    const queryKey = [
        'expertCommitteeHistoryList',
        params.userId,
        params.pageNumber ?? 0,
        params.pageSize ?? 10,
        params.sort ?? 'string',
    ];

    return useQuery({
        queryKey,
        queryFn: () => memberApi.getExpertCommitteeHistoryList(params),
        enabled: enabled && !!params.userId,
        staleTime: 1000 * 60 * 5,
        gcTime: 1000 * 60 * 10,
        keepPreviousData: true,
    });
};

export default memberApi;
