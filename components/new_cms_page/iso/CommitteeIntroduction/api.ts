'use client';

import { useApi } from '@/services/apiService';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

/* ----------------------------- 📘 위원회 소개 조회 ----------------------------- */

// 위원회 소개 조회 파라미터
export interface GetCommitteeIntroParams {
    menuId: string | number;
}

// 위원회 소개 조회 응답
export interface CommitteeIntroData {
    contentId: number;
    menuId: number;
    content: string;
}

export const useCommitteeIntroQuery = (params: GetCommitteeIntroParams, enabled = true) => {
    return useQuery({
        queryKey: ['committeeIntro', params],
        queryFn: async () => {
            // CORS 문제 해결을 위해 Next.js 프록시 사용 (상대 경로로 요청)
            const endpoint = `/api/iso/committeeIntroductionMng/GetCommitteeIntro`;

            console.log('📝 [GetCommitteeIntro] 요청 시작:', {
                endpoint,
                params,
            });

            // axios를 직접 사용하여 상대 경로로 요청 (Next.js rewrites 활용)
            const response = await axios.get(endpoint, { params });

            console.log('✅ [GetCommitteeIntro] 응답 받음:', response.data);

            // API 응답 구조에 따라 처리
            if (response.data && response.data.result) {
                return response.data.result as CommitteeIntroData;
            }
            
            // result가 null이거나 없는 경우 기본값 반환
            return null;
        },
        enabled,
        staleTime: 1000 * 60 * 3, // 3분
        retry: 1,
    });
};

/* ----------------------------- 📘 위원회 소개 수정 ----------------------------- */

// 위원회 소개 수정 파라미터
export interface UpdateCommitteeIntroParams {
    menuId: string | number;
    content: string;
}

// 위원회 소개 수정 응답
export interface UpdateCommitteeIntroResult {
    resultMsg: string;
}

export const useUpdateCommitteeIntro = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (params: UpdateCommitteeIntroParams): Promise<UpdateCommitteeIntroResult> => {
            // CORS 문제 해결을 위해 Next.js 프록시 사용 (상대 경로로 요청)
            // PUT 요청으로 파라미터를 query string으로 전달
            const endpoint = `/api/iso/committeeIntroductionMng/UpdateCommitteeIntro`;

            console.log('📝 [UpdateCommitteeIntro] 요청 시작:', {
                endpoint,
                params,
            });

            // axios를 직접 사용하여 상대 경로로 요청 (Next.js rewrites 활용)
            // PUT 요청이지만 body는 비어있고 params는 query string으로 전달
            const response = await axios.put(endpoint, {}, { params });

            console.log('✅ [UpdateCommitteeIntro] 응답 받음:', response.data);

            return response.data.result as UpdateCommitteeIntroResult;
        },
        onSuccess: () => {
            // 수정 후 데이터 새로고침
            queryClient.invalidateQueries({ queryKey: ['committeeIntro'] });
        },
    });
};

