'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 카테고리 관리 -> 체재비 지급 기준 API
 * 
 * 직급별 계상기준, 국외여비정액표 관리
 */

// ============================================================================
// Types & Interfaces - 직급별 계상기준
// ============================================================================

/**
 * 직급별 계상 기준 목록 조회 응답
 */
export interface PositionStandard {
    standardId: string;
    positionCode: string;
    positionName: string;
    standardAmount: number;
    useYn: 'Y' | 'N';
    regDate: string;
    modDate?: string;
}

export interface GetPositionStandardListResponse {
    status: number;
    result: {
        standards: PositionStandard[];
        totalCount: number;
    };
}

/**
 * 직급별 계상 기준 삽입 파라미터
 */
export interface InsertPositionStandardParams {
    positionCode: string;
    positionName: string;
    standardAmount: number;
    useYn?: 'Y' | 'N';
}

export interface InsertPositionStandardResponse {
    status: number;
    result: {
        resultMsg: string;
        standardId: string;
    };
}

/**
 * 직급별 계상 기준 수정 파라미터
 */
export interface UpdatePositionStandardParams {
    standardId: string;
    positionCode?: string;
    positionName?: string;
    standardAmount?: number;
    useYn?: 'Y' | 'N';
}

export interface UpdatePositionStandardResponse {
    status: number;
    result: {
        resultMsg: string;
        standardId: string;
    };
}

// ============================================================================
// Types & Interfaces - 국외여비정액표
// ============================================================================

/**
 * 국외 여비 정액표 정보
 */
export interface ForeignTripCost {
    costId: string;
    regionCode: string;
    regionName: string;
    positionCode: string;
    positionName: string;
    dailyAllowance: number;
    accommodationCost: number;
    useYn: 'Y' | 'N';
    regDate: string;
    modDate?: string;
}

export interface GetForeignTripCostListResponse {
    status: number;
    result: {
        costs: ForeignTripCost[];
        totalCount: number;
    };
}

/**
 * 국외 여비 정액표 목록 수정 파라미터
 */
export interface UpdateForeignTripCostListParams {
    costId: string;
    regionCode?: string;
    regionName?: string;
    positionCode?: string;
    positionName?: string;
    dailyAllowance?: number;
    accommodationCost?: number;
    useYn?: 'Y' | 'N';
}

export interface UpdateForeignTripCostListResponse {
    status: number;
    result: {
        resultMsg: string;
        costId: string;
    };
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 카테고리 관리 -> 체재비 지급 기준 API Hook
 */
export const useIseExpensePaymentStandardApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/categoryManage/systemCost';

    // ========================================================================
    // 직급별 계상기준
    // ========================================================================

    /**
     * 직급별 계상 기준 목록 조회
     * GET /api/v1/ISE/cms/categoryManage/systemCost/GetPositionStandardList
     */
    const getPositionStandardList = async (): Promise<PositionStandard[]> => {
        const endpoint = `${BASE_URL}/GetPositionStandardList`;

        console.log('📊 [getPositionStandardList] 요청 시작:', { endpoint });

        const response = await axios.get<GetPositionStandardListResponse>(endpoint);

        console.log('✅ [getPositionStandardList] 응답 받음:', response.data);

        return response.data.result.standards;
    };

    /**
     * 직급별 계상 기준 삽입
     * POST /api/v1/ISE/cms/categoryManage/systemCost/InsertPositionStandard
     */
    const insertPositionStandard = async (params: InsertPositionStandardParams): Promise<InsertPositionStandardResponse['result']> => {
        const endpoint = `${BASE_URL}/InsertPositionStandard`;

        console.log('➕ [insertPositionStandard] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.post<InsertPositionStandardResponse>(endpoint, params);

        console.log('✅ [insertPositionStandard] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 직급별 계상 기준 수정
     * PUT /api/v1/ISE/cms/categoryManage/systemCost/UpdatePositionStandard
     */
    const updatePositionStandard = async (params: UpdatePositionStandardParams): Promise<UpdatePositionStandardResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdatePositionStandard`;

        console.log('✏️ [updatePositionStandard] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<UpdatePositionStandardResponse>(endpoint, params);

        console.log('✅ [updatePositionStandard] 응답 받음:', response.data);

        return response.data.result;
    };

    // ========================================================================
    // 국외여비정액표
    // ========================================================================

    /**
     * 국외 여비 정액표 목록 조회
     * GET /api/v1/ISE/cms/categoryManage/systemCost/GetForeignTripCostList
     */
    const getForeignTripCostList = async (): Promise<ForeignTripCost[]> => {
        const endpoint = `${BASE_URL}/GetForeignTripCostList`;

        console.log('💰 [getForeignTripCostList] 요청 시작:', { endpoint });

        const response = await axios.get<GetForeignTripCostListResponse>(endpoint);

        console.log('✅ [getForeignTripCostList] 응답 받음:', response.data);

        return response.data.result.costs;
    };

    /**
     * 국외 여비 정액표 목록 수정
     * PUT /api/v1/ISE/cms/categoryManage/systemCost/UpdateForeignTripCostList
     */
    const updateForeignTripCostList = async (params: UpdateForeignTripCostListParams): Promise<UpdateForeignTripCostListResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdateForeignTripCostList`;

        console.log('✏️ [updateForeignTripCostList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<UpdateForeignTripCostListResponse>(endpoint, params);

        console.log('✅ [updateForeignTripCostList] 응답 받음:', response.data);

        return response.data.result;
    };

    return {
        // 직급별 계상기준
        getPositionStandardList,
        insertPositionStandard,
        updatePositionStandard,
        // 국외여비정액표
        getForeignTripCostList,
        updateForeignTripCostList,
    };
};

