'use client';

import { useApi } from '@/services/apiService';

// 다운로드 사유 입력 파라미터
export interface InsertDownloadReasonParams {
    menu: string; // 메뉴 경로 (ex: 회원관리 > 전체회원)
    title: string; // 다운로드 제목
    downReason: string; // 다운로드 사유
    workCode: string; // E: 엑셀다운로드 사유입력, I: 인설트, U: 업데이트, D: 삭제
}

// 다운로드 사유 입력 응답 (result 부분만)
export interface InsertDownloadReasonResult {
    resultMsg: string;
}

// 공통 API 함수들
export const useIsoCmsCommonApi = () => {
    const { postData } = useApi();

    // 다운로드 사유 입력
    const insertDownloadReason = async (params: InsertDownloadReasonParams): Promise<InsertDownloadReasonResult> => {
        // CORS 문제 해결을 위해 Next.js 프록시 사용
        const endpoint = `/api/iso/isoCmsCommon/InsertDownloadReason`;

        console.log('📝 [insertDownloadReason] 요청 시작:', {
            endpoint,
            params,
        });

        // postData는 response.data.result만 반환하므로 타입을 InsertDownloadReasonResult로 지정
        const result = await postData<InsertDownloadReasonResult>(endpoint, params);

        console.log('✅ [insertDownloadReason] 응답 받음:', result);

        return result;
    };

    return {
        insertDownloadReason,
    };
};
