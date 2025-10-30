'use client';

import axios from '@/lib/axios';

// 다운로드 사유 입력 파라미터
export interface InsertDownloadReasonParams {
    menu: string; // 메뉴 경로 (ex: 회원관리 > 전체회원)
    title: string; // 다운로드 제목
    downReason: string; // 다운로드 사유
    workCode: string; // E: 엑셀다운로드 사유입력, I: 인설트, U: 업데이트, D: 삭제
}

// 다운로드 사유 입력 응답
export interface InsertDownloadReasonResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

// 공통 API 함수들
export const useIsoCmsCommonApi = () => {
    // 다운로드 사유 입력
    const insertDownloadReason = async (params: InsertDownloadReasonParams): Promise<InsertDownloadReasonResponse['result']> => {
        // CORS 문제 해결을 위해 Next.js 프록시 사용
        // /api/iso/isoCmsCommon/InsertDownloadReason → http://211.253.241.175:8050/api/v1/ISO/cms/isoCmsCommon/InsertDownloadReason
        const endpoint = `/api/iso/isoCmsCommon/InsertDownloadReason`;

        console.log('📝 [insertDownloadReason] 요청 시작:', {
            endpoint,
            params,
        });

        // POST 요청이지만 파라미터는 query string으로 전달
        const response = await axios.post<InsertDownloadReasonResponse>(
            endpoint,
            null, // body는 비어있음
            {
                params, // query string으로 전달
            }
        );

        console.log('✅ [insertDownloadReason] 응답 받음:', response.data);

        return response.data.result;
    };

    return {
        insertDownloadReason,
    };
};
