'use client';

import axios from '@/lib/axios';
import qs from 'qs';

/**
 * ISE CMS 카테고리 관리 -> 체재비 지급 기준 API
 *
 * - 직급별 계상기준
 *   - 목록 조회: GET  /GetPositionStandardList
 *   - 삽입:     POST /InsertPositionStandard      (Query 전송)
 *   - 수정:     PUT  /UpdatePositionStandard      (JSON Body 전송)
 *
 * - 국외여비정액표
 *   - 목록 조회: GET  /GetForeignTripCostList
 *   - 수정:     PUT  /UpdateForeignTripCostList   (JSON Body 전송)
 */

// ============================================================================
// Types & Interfaces - 직급별 계상기준
// ============================================================================

export interface PositionStandard {
  lel: string;                          // '책임급' | '선임급' 등 (표시 문자열)
  universityCriteria: string | null;
  nationalResearchInstCriteria: string | null;
  govResearchInstCriteria: string | null;
  companyCriteria: string | null;
  [key: string]: any;
}

export interface GetPositionStandardListResponse {
  status: number;
  result: PositionStandard[];
}

export interface InsertPositionStandardParams {
  insertPositionStandardList: Array<{
    lel?: string;   // ✅ '책임급' / '선임급' 같은 표시 문자열로 보낼 것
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
    resultMsg: string;
    [key: string]: any;
  };
}

export interface UpdatePositionStandardParams {
  updatePositionStandardList: Array<{
    lel?: string;   // ✅ '책임급' / '선임급' 같은 표시 문자열로 보낼 것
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
    resultMsg: string;
    [key: string]: any;
  };
}

// ============================================================================
// Types & Interfaces - 국외여비정액표
// ============================================================================

export interface ForeignTripCost {
  seq: number;
  lel: string;
  areaLel: string;
  ddEpn: number;
  fdEpn: number;
  stayEpn: number;
  regDd: string | null;
  regNm: string | null;
  uptDd: string | null;
  uptNm: string | null;
  useYn: 'Y' | 'N';
  [key: string]: any;
}

export interface GetForeignTripCostListResponse {
  status: number;
  result: ForeignTripCost[];
}

export interface UpdateForeignTripCostListParams {
  updateForeignTripCostList: Array<{
    seq?: string | number;
    ddEpn?: string | number;
    fdEpn?: string | number;
    stayEpn?: string | number;
    [key: string]: any;
  }>;
}

export interface UpdateForeignTripCostListResponse {
  status: number;
  result: {
    resultMsg: string;
    costId?: string;
    [key: string]: any;
  };
}

// ============================================================================
// API Hook
// ============================================================================

export const useIseExpensePaymentStandardApi = () => {
  const BASE_URL = `${process.env.NEXT_PUBLIC_ISE_API_URL || ''}/api/v1/ISE/cms/categoryManage/systemCost`;

  // -------------------------- 직급별 계상기준 ------------------------------

  /** 목록 조회 */
  const getPositionStandardList = async (): Promise<PositionStandard[]> => {
    const endpoint = `${BASE_URL}/GetPositionStandardList`;
    const res = await axios.get<GetPositionStandardListResponse>(endpoint);
    return res.data?.result ?? [];
  };

  /** 삽입 (Query 전송) */
  const insertPositionStandard = async (
    params: InsertPositionStandardParams
  ): Promise<InsertPositionStandardResponse['result']> => {
    const endpoint = `${BASE_URL}/InsertPositionStandard`;

    // 스웨거 스펙: insertPositionStandardList 를 쿼리스트링으로
    const query = qs.stringify(params, { arrayFormat: 'indices' });
    const url = `${endpoint}?${query}`;

    const res = await axios.post<InsertPositionStandardResponse>(url);
    return res.data.result;
  };

  /** 수정 (JSON Body) */
  const updatePositionStandard = async (
    params: UpdatePositionStandardParams
  ): Promise<UpdatePositionStandardResponse['result']> => {
    const endpoint = `${BASE_URL}/UpdatePositionStandard`;
    const res = await axios.put<UpdatePositionStandardResponse>(endpoint, params);
    return res.data.result;
  };

  // -------------------------- 국외 여비 정액표 ------------------------------

  /** 목록 조회 */
  const getForeignTripCostList = async (): Promise<ForeignTripCost[]> => {
    const endpoint = `${BASE_URL}/GetForeignTripCostList`;
    const res = await axios.get<GetForeignTripCostListResponse>(endpoint);
    return res.data?.result ?? [];
  };

  /** 수정 (JSON Body) */
  const updateForeignTripCostList = async (
    params: UpdateForeignTripCostListParams
  ): Promise<UpdateForeignTripCostListResponse['result']> => {
    const endpoint = `${BASE_URL}/UpdateForeignTripCostList`;
    const res = await axios.put<UpdateForeignTripCostListResponse>(endpoint, params);
    return res.data.result;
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
