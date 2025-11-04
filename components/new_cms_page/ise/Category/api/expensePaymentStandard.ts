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
 * 직급별 계상 기준 정보
 */
export interface PositionStandard {
    lel: string;                            // 레벨
    universityCriteria: string;             // 대학 기준 (예: "교수")
    nationalResearchInstCriteria: string;   // 국가연구소 기준 (예: "책임연구원")
    govResearchInstCriteria: string;        // 정부연구소 기준 (예: "수석연구원")
    companyCriteria: string;                // 기업 기준 (예: "부장")
}

export interface GetPositionStandardListResponse {
    status: number;
    result: PositionStandard[];  // 항상 배열로 반환
}

/**
 * 직급별 계상 기준 삽입 파라미터
 */
export interface InsertPositionStandardParams {
    insertPositionStandardList: Array<{
        lel?: string;
        universityCriteria?: string;
        nationalResearchInstCriteria?: string;
        govResearchInstCriteria?: string;
        companyCriteria?: string;
        [key: string]: any;
    }>;
}

export interface InsertPositionStandardResponse {
    status: number;
    result: {
        resultMsg: string;  // 예: "직급별 계상 기준 등록에 실패하였습니다."
    };
}

/**
 * 직급별 계상 기준 수정 파라미터
 */
export interface UpdatePositionStandardParams {
    updatePositionStandardList: Array<{
        lel?: string;
        universityCriteria?: string;
        nationalResearchInstCriteria?: string;
        govResearchInstCriteria?: string;
        companyCriteria?: string;
        [key: string]: any;
    }>;
}

export interface UpdatePositionStandardResponse {
    status: number;
    result: {
        resultMsg: string;  // 예: "직급별 계상 기준 수정에 실패하였습니다."
    };
}

// ============================================================================
// Types & Interfaces - 국외여비정액표
// ============================================================================

/**
 * 국외 여비 정액표 정보
 */
export interface ForeignTripCost {
    seq: number;           // 순번
    lel: string;          // 레벨 (책임급/선임급)
    areaLel: string;      // 지역별 등급 (가/나/다)
    ddEpn: number;        // 일비
    fdEpn: number;        // 식비
    stayEpn: number;      // 숙박비
    regDd: string;        // 등록일시
    regNm: string;        // 등록자명
    uptDd: string;        // 수정일시
    uptNm: string;        // 수정자명
    useYn: 'Y' | 'N';     // 사용여부
}

export interface GetForeignTripCostListResponse {
    status: number;
    result: ForeignTripCost[];  // 항상 배열로 반환
}

/**
 * 국외 여비 정액표 목록 수정 파라미터
 */
export interface UpdateForeignTripCostListParams {
    updateForeignTripCostList: Array<{
        ddEpn?: string;      // 일비
        fdEpn?: string;      // 식비  
        stayEpn?: string;    // 숙박비
        seq?: string;        // 순번
        [key: string]: any;
    }>;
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
    const BASE_URL = `${process.env.NEXT_PUBLIC_ISE_API_URL || ''}/api/v1/ISE/cms/categoryManage/systemCost`;

    // ========================================================================
    // 직급별 계상기준
    // ========================================================================

    /**
     * 직급별 계상 기준 목록 조회
     * GET /api/v1/ISE/cms/categoryManage/systemCost/GetPositionStandardList
     * 
     * @returns PositionStandard[]
     */
    const getPositionStandardList = async (): Promise<PositionStandard[]> => {
        const endpoint = `${BASE_URL}/GetPositionStandardList`;

        console.log('📊 [getPositionStandardList] 요청 시작:', { endpoint });

        const response = await axios.get<GetPositionStandardListResponse>(endpoint);

        console.log('✅ [getPositionStandardList] 응답 받음:', response.data);

        // 항상 배열로 반환
        return response.data.result || [];
    };

    /**
     * 직급별 계상 기준 삽입
     * POST /api/v1/ISE/cms/categoryManage/systemCost/InsertPositionStandard
     * 
     * @param params - insertPositionStandardList (array[object]) - query parameter로 전송
     * @returns { resultMsg: string }
     * 
     * POST지만 Query Parameters로 전송됨
     */
    const insertPositionStandard = async (params: InsertPositionStandardParams): Promise<InsertPositionStandardResponse['result']> => {
        const endpoint = `${BASE_URL}/InsertPositionStandard`;

        console.log('➕ [insertPositionStandard] 요청 시작:', {
            endpoint,
            params,
        });

        // POST지만 query parameter로 전송
        const response = await axios.post<InsertPositionStandardResponse>(
            endpoint,
            null,
            { params }
        );

        console.log('✅ [insertPositionStandard] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 직급별 계상 기준 수정
     * PUT /api/v1/ISE/cms/categoryManage/systemCost/UpdatePositionStandard
     * 
     * @param params - updatePositionStandardList (array[object]) - query parameter로 전송
     * @returns { resultMsg: string }
     * 
     * PUT이지만 Query Parameters로 전송됨
     */
    const updatePositionStandard = async (params: UpdatePositionStandardParams): Promise<UpdatePositionStandardResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdatePositionStandard`;

        console.log('✏️ [updatePositionStandard] 요청 시작:', {
            endpoint,
            params,
        });

        // PUT이지만 query parameter로 전송
        const response = await axios.put<UpdatePositionStandardResponse>(
            endpoint,
            null,
            { params }
        );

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

        // 항상 배열로 반환
        return response.data.result || [];
    };

    /**
     * 국외 여비 정액표 목록 수정
     * PUT /api/v1/ISE/cms/categoryManage/systemCost/UpdateForeignTripCostList
     * 
     * @param params - updateForeignTripCostList (array[object]) - query parameter로 전송
     * 
     * PUT이지만 Query Parameters로 전송됨
     */
    const updateForeignTripCostList = async (params: UpdateForeignTripCostListParams): Promise<UpdateForeignTripCostListResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdateForeignTripCostList`;

        console.log('✏️ [updateForeignTripCostList] 요청 시작:', {
            endpoint,
            params,
        });

        // PUT이지만 query parameter로 전송
        const response = await axios.put<UpdateForeignTripCostListResponse>(
            endpoint,
            null,
            { params }
        );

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

