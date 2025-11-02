'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 통계관리 API
 * 
 * 수요조사, 출장경비, 전문가, 전문가 지원, 멘토링, 결과보고서 통계 조회
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

/**
 * 년도 목록 조회 응답
 */
export interface CmsYearItem {
    year: string;
}

export interface GetCmsYearListResponse {
    status: number;
    result: {
        years: CmsYearItem[];
    };
}

/**
 * 통계 조회 공통 파라미터
 */
export interface GetStatisticsParams {
    year?: string;
    startDate?: string;
    endDate?: string;
}

/**
 * 수요조사 통계 응답
 */
export interface DemandGraphData {
    category: string;
    value: number;
    percentage?: number;
}

export interface GetDemandGraphResponse {
    status: number;
    result: {
        data: DemandGraphData[];
        totalCount: number;
    };
}

/**
 * 출장 경비 사전사후 통계 응답
 */
export interface ExpenseGraphData {
    category: string;
    beforeAmount: number;
    afterAmount: number;
    totalAmount: number;
}

export interface GetExpenseGraphResponse {
    status: number;
    result: {
        data: ExpenseGraphData[];
        totalAmount: number;
    };
}

/**
 * 전문가 통계 응답
 */
export interface ExpertGraphData {
    category: string;
    count: number;
    percentage?: number;
}

export interface GetExpertGraphResponse {
    status: number;
    result: {
        data: ExpertGraphData[];
        totalCount: number;
    };
}

/**
 * 전문가 지원 통계 응답
 */
export interface ExpertSupportGraphData {
    category: string;
    supportCount: number;
    amount?: number;
}

export interface GetExpertSupportGraphResponse {
    status: number;
    result: {
        data: ExpertSupportGraphData[];
        totalSupportCount: number;
        totalAmount?: number;
    };
}

/**
 * 멘토링 통계 응답
 */
export interface MentoringGraphData {
    category: string;
    count: number;
    percentage?: number;
}

export interface GetMentoringGraphResponse {
    status: number;
    result: {
        data: MentoringGraphData[];
        totalCount: number;
    };
}

/**
 * 결과 보고서 통계 응답
 */
export interface ResultGraphData {
    category: string;
    count: number;
    percentage?: number;
}

export interface GetResultGraphResponse {
    status: number;
    result: {
        data: ResultGraphData[];
        totalCount: number;
    };
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 통계관리 API Hook
 */
export const useIseStatisticsApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/graphMng';

    /**
     * 년도 목록 조회
     * GET /api/v1/ISE/cms/graphMng/GetCmsYearList
     */
    const getCmsYearList = async (): Promise<CmsYearItem[]> => {
        const endpoint = `${BASE_URL}/GetCmsYearList`;

        console.log('📅 [getCmsYearList] 요청 시작:', { endpoint });

        const response = await axios.get<GetCmsYearListResponse>(endpoint);

        console.log('✅ [getCmsYearList] 응답 받음:', response.data);

        return response.data.result.years;
    };

    /**
     * 수요조사 통계
     * GET /api/v1/ISE/cms/graphMng/GetDemandGraph
     */
    const getDemandGraph = async (params?: GetStatisticsParams): Promise<GetDemandGraphResponse['result']> => {
        const endpoint = `${BASE_URL}/GetDemandGraph`;

        console.log('📊 [getDemandGraph] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetDemandGraphResponse>(endpoint, {
            params,
        });

        console.log('✅ [getDemandGraph] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 출장 경비 사전사후 통계
     * GET /api/v1/ISE/cms/graphMng/GetExpenssGraph
     */
    const getExpenseGraph = async (params?: GetStatisticsParams): Promise<GetExpenseGraphResponse['result']> => {
        const endpoint = `${BASE_URL}/GetExpenssGraph`;

        console.log('💰 [getExpenseGraph] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetExpenseGraphResponse>(endpoint, {
            params,
        });

        console.log('✅ [getExpenseGraph] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 전문가 통계
     * GET /api/v1/ISE/cms/graphMng/GetExpertGraph
     */
    const getExpertGraph = async (params?: GetStatisticsParams): Promise<GetExpertGraphResponse['result']> => {
        const endpoint = `${BASE_URL}/GetExpertGraph`;

        console.log('👨‍💼 [getExpertGraph] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetExpertGraphResponse>(endpoint, {
            params,
        });

        console.log('✅ [getExpertGraph] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 전문가 지원 통계
     * GET /api/v1/ISE/cms/graphMng/GetExpertSupportGraph
     */
    const getExpertSupportGraph = async (params?: GetStatisticsParams): Promise<GetExpertSupportGraphResponse['result']> => {
        const endpoint = `${BASE_URL}/GetExpertSupportGraph`;

        console.log('🤝 [getExpertSupportGraph] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetExpertSupportGraphResponse>(endpoint, {
            params,
        });

        console.log('✅ [getExpertSupportGraph] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 멘토링 통계
     * GET /api/v1/ISE/cms/graphMng/GetMentoringGraph
     */
    const getMentoringGraph = async (params?: GetStatisticsParams): Promise<GetMentoringGraphResponse['result']> => {
        const endpoint = `${BASE_URL}/GetMentoringGraph`;

        console.log('🎓 [getMentoringGraph] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetMentoringGraphResponse>(endpoint, {
            params,
        });

        console.log('✅ [getMentoringGraph] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 결과 보고서 통계
     * GET /api/v1/ISE/cms/graphMng/GetResultGraph
     */
    const getResultGraph = async (params?: GetStatisticsParams): Promise<GetResultGraphResponse['result']> => {
        const endpoint = `${BASE_URL}/GetResultGraph`;

        console.log('📄 [getResultGraph] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetResultGraphResponse>(endpoint, {
            params,
        });

        console.log('✅ [getResultGraph] 응답 받음:', response.data);

        return response.data.result;
    };

    return {
        getCmsYearList,
        getDemandGraph,
        getExpenseGraph,
        getExpertGraph,
        getExpertSupportGraph,
        getMentoringGraph,
        getResultGraph,
    };
};



