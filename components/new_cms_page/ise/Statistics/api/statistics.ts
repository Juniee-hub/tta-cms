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
    dd: string;
}

export interface GetCmsYearListResponse {
    status: number;
    result: CmsYearItem[];
}

/**
 * 수요조사 통계 파라미터
 */
export interface GetDemandGraphParams {
    startdd?: string;  // 조회 시작 일자 (예: 2023-01-01)
    enddd?: string;    // 조회 종료 일자 (예: 2023-12-02)
}

/**
 * 수요조사 통계 응답
 */
export interface DemandGraphItem {
    dd: string;                // 날짜 (예: 2023-01)
    dmdReshReptCnt: number;    // 수요조사 결과 보고 건수
    dmdReshApprCnt: number;    // 수요조사 결과 승인 건수
}

export interface GetDemandGraphResponse {
    status: number;
    result: DemandGraphItem[];
}

/**
 * 출장 경비 사전사후 통계 파라미터
 */
export interface GetExpenseGraphParams {
    dd?: string;   // 연도 (예: 2021)
    sv?: string;   // 이름 (예: 홍길동)
}

/**
 * 출장 경비 사전사후 통계 응답 항목
 */
export interface ExpenseGraphItem {
    dd: string;                     // 연도
    btripSeq: number;              // 출장 순번
    beforeAmount?: number;         // 사전 금액
    afterAmount?: number;          // 사후 금액
    [key: string]: any;            // 기타 필드
}

/**
 * 출장 경비 사전사후 통계 응답
 */
export interface GetExpenseGraphResponse {
    status: number;
    result: ExpenseGraphItem[];
}

/**
 * 전문가 통계 응답
 */
export interface ActStndOrgItem {
    dd: string;
    actStndOrgCntItuTCnt: number;
    actStndOrgCntItuRCnt: number;
    actStndOrgCntItuDCnt: number;
    actStndOrgCntIecCnt: number;
    actStndOrgCntIsoCnt: number;
    actStndOrgCntJtc1Cnt: number;
    actStndOrgCntAptCnt: number;
    actStndOrgCntIeeeCnt: number;
    actStndOrgCntIetfCnt: number;
    actStndOrgCntOnemCnt: number;
    actStndOrgCnt3gppCnt: number;
    actStndOrgCntW3cCnt: number;
    actStndOrgCntOcfCnt: number;
    actStndOrgCntEtcCnt: number;
    [key: string]: any;
}

export interface ChairManItem {
    dd: string;
    [key: string]: any;
}

export interface ExpItem {
    dd: string;
    expNewCnt: number;
    expLeavCnt: number;
    yyExpNewCnt: number;
    yyExpLeavCnt: number;
}

export interface PubcStndItem {
    dd: string;
    pubcStndOrgTotCnt: number;
    privStndOrgTotCnt: number;
    pubcPrivDuplCnt: number;
}

export interface DetActItem {
    dd: string;
    detActArea01Cnt: number;
    detActArea02Cnt: number;
    detActArea03Cnt: number;
    detActArea04Cnt: number;
    detActArea05Cnt: number;
    detActArea06Cnt: number;
    detActArea07Cnt: number;
    detActArea08Cnt: number;
    detActArea09Cnt: number;
    detActArea10Cnt: number;
}

export interface UnitItem {
    dd: string;
    unitOrgCodeSmlComyCnt: number;
    unitOrgCodeBigComyCnt: number;
    unitOrgCodeOrgCnt: number;
    unitOrgCodeSchCnt: number;
    unitOrgCodeEtcCnt: number;
}

export interface GetExpertGraphResponse {
    status: number;
    result: {
        actStndOrgList: {
            actStndOrgList: ActStndOrgItem[];
        };
        chairManList: {
            chairManList: ChairManItem[];
        };
        expList: {
            expList: ExpItem[];
        };
        pubcStndList: {
            pubcStndList: PubcStndItem[];
        };
        detActList: {
            detActList: DetActItem[];
        };
        unitList: {
            unitList: UnitItem[];
        };
    };
}

/**
 * 전문가 지원 통계 파라미터
 */
export interface GetExpertSupportGraphParams {
    dd?: string;   // 연도 (예: 2023)
    sv?: string;   // 이름 (예: 홍길동)
}

/**
 * 전문가 지원 통계 응답 항목
 */
export interface ExpertSupportGraphItem {
    dd: string;                        // 연도
    btripSeq: number;                  // 출장 순번
    reltRptCnt: number;                // 관련 보고서 건수
    interStndMetgReltCont: number;     // 국제 표준 회의 관련 내용
    idocReflReltCnt: number;           // 기고서 반영 관련 건수
    newTrimReltCnt: number;            // 신규 용어 관련 건수
    stndExchActUseBdwnCnt: number;     // 표준 교류 활동 사용 내역 건수
    cmanActCnt: number;                // 의장단 활동 건수
}

/**
 * 전문가 지원 통계 응답
 */
export interface GetExpertSupportGraphResponse {
    status: number;
    result: ExpertSupportGraphItem[];
}

/**
 * 멘토링 통계 응답
 */
export interface MasterMentoringItem {
    dd: string;
    mtrgCnt: number;
    mtrgCpayEpn: number;
}

export interface MatchingItem {
    dd: string;
    mtrgItuTCnt: number;
    mtrgItuRCnt: number;
    mtrgItuDCnt: number;
    mtrgIecCnt: number;
    mtrgIsoCnt: number;
    mtrgJtc1Cnt: number;
    mtrgAptCnt: number;
    mtrgIeeeCnt: number;
    mtrgIetfCnt: number;
    mtrgOnemCnt: number;
    mtrg3gppCnt: number;
    mtrgW3cCnt: number;
    mtrgOcfCnt: number;
    mtrgEtcCnt: number;
    mtrgLvl1Cnt: number;
    mtrgLvl2Cnt: number;
    mtrgLvl3Cnt: number;
    mtrgLvl4Cnt: number;
    mtrgLvl5Cnt: number;
    [key: string]: any;
}

export interface GetMentoringGraphResponse {
    status: number;
    result: {
        masterMentoringList: {
            mentoringList: MasterMentoringItem[];
        };
        matchingList: {
            matchingList: MatchingItem[];
        };
    };
}

/**
 * 결과 보고서 통계 응답
 */
export interface IdocItem {
    dd: string;
    idocCnt: number;
}

export interface ExpSupExpensItem {
    dd: string;
    btripTotEpn: number;
    btripEpnPayCnt: number;
}

export interface SupEpnItem {
    dd: string;
    btripEpnCtacCnt: number;
    btripEpnUtacCnt: number;
}

export interface IdocResultItem {
    dd: string;
    reltRptCnt: number;
    idocCnt: number;
}

export interface ExpIdocItem {
    dd: string;
    idocCtrtAdvCnt: number;
    idocCrtrReltCnt: number;
    idocCrtrPoliCnt: number;
    idocCrtrConrCnt: number;
    idocCrtrEtcCnt: number;
    idocCrtrReflCnt: number;
    idocCrtrUnreflCnt: number;
}

export interface NewWordItem {
    dd: string;
    reltRptCnt: number;
    newTrimCnt: number;
}

export interface StdIssueItem {
    dd: string;
    isuTrimCnt: number;
}

export interface ExpOrgCostItem {
    dd: string;
    [key: string]: any;
}

export interface ExpAffiliCostItem {
    dd: string;
    unitOrgCodeSmlComyCnt: number;
    unitOrgCodeBigComyCnt: number;
    unitOrgCodeOrgCnt: number;
    unitOrgCodeSchCnt: number;
    unitOrgCodeEtcCnt: number;
}

export interface NewExpYearItem {
    dd: string;
    reltRptApprCnt: number;
    yyExpReltRptApprCnt: number;
}

export interface NewChairManItem {
    dd: string;
    [key: string]: any;
}

export interface GetResultGraphResponse {
    status: number;
    result: {
        idocList: {
            idocList: IdocItem[];
        };
        expSupExpenssList: {
            expSupExpenssList: ExpSupExpensItem[];
        };
        supEpnList: {
            supEpnList: SupEpnItem[];
        };
        idocResultList: {
            idocResultList: IdocResultItem[];
        };
        expIdocList: {
            expIdocList: ExpIdocItem[];
        };
        newWordList: {
            newWordList: NewWordItem[];
        };
        stdIssueList: {
            stdIssueList: StdIssueItem[];
        };
        expOrgCostList: {
            expOrgCostList: ExpOrgCostItem[];
        };
        expAffiliCostList: {
            expAffiliCostList: ExpAffiliCostItem[];
        };
        newExpYearList: {
            newExpYearList: NewExpYearItem[];
        };
        newChairManList: {
            newChairManList: NewChairManItem[];
        };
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

        return response.data.result;
    };

    /**
     * 수요조사 통계
     * GET /api/v1/ISE/cms/graphMng/GetDemandGraph
     */
    const getDemandGraph = async (params?: GetDemandGraphParams): Promise<GetDemandGraphResponse['result']> => {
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
    const getExpenseGraph = async (params?: GetExpenseGraphParams): Promise<GetExpenseGraphResponse['result']> => {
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
    const getExpertGraph = async (): Promise<GetExpertGraphResponse['result']> => {
        const endpoint = `${BASE_URL}/GetExpertGraph`;

        console.log('👨‍💼 [getExpertGraph] 요청 시작:', {
            endpoint,
        });

        const response = await axios.get<GetExpertGraphResponse>(endpoint);

        console.log('✅ [getExpertGraph] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 전문가 지원 통계
     * GET /api/v1/ISE/cms/graphMng/GetExpertSupportGraph
     */
    const getExpertSupportGraph = async (params?: GetExpertSupportGraphParams): Promise<GetExpertSupportGraphResponse['result']> => {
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
    const getMentoringGraph = async (): Promise<GetMentoringGraphResponse['result']> => {
        const endpoint = `${BASE_URL}/GetMentoringGraph`;

        console.log('🎓 [getMentoringGraph] 요청 시작:', {
            endpoint,
        });

        const response = await axios.get<GetMentoringGraphResponse>(endpoint);

        console.log('✅ [getMentoringGraph] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 결과 보고서 통계
     * GET /api/v1/ISE/cms/graphMng/GetResultGraph
     */
    const getResultGraph = async (): Promise<GetResultGraphResponse['result']> => {
        const endpoint = `${BASE_URL}/GetResultGraph`;

        console.log('📄 [getResultGraph] 요청 시작:', {
            endpoint,
        });

        const response = await axios.get<GetResultGraphResponse>(endpoint);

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



