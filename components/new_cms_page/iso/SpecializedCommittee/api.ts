'use client';

import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';

// CORS 문제 해결을 위해 Next.js 프록시 사용
// next.config.js 프록시: /api/iso/:path* → http://211.253.241.175:8050/api/v1/ISO/cms/:path*
// 예: /api/iso/committeeManagement/GetExpertCommitteeList → http://211.253.241.175:8050/api/v1/ISO/cms/committeeManagement/GetExpertCommitteeList
const API_ROOT = `/api/iso`;
const COMMITTEE_MANAGEMENT_URL = `${API_ROOT}/committeeManagement`;

/* ----------------------------- 📘 전문위원회 목록 조회 ----------------------------- */
export interface ExpertCommitteeListParams {
  tabPos3: string;
  searchValue1?: string;
  searchKeyword?: string;
  searchValue2?: string;
  page: number;
  size: number;
  sort: string;
}

export interface ExpertCommitteeItem {
  no: number;
  cmtType: string;
  cmtName: string;
  countryCode1Name: string;
  countryCode2Name: string;
  nameArr?: number | string;
  regDate: string;
  expiredDate: string;
  status: string;
  parent: number;
  sort: number;
}

export interface ExpertCommitteeListResponse {
  status: number;
  result: {
    expertCommitteeList: {
      content: ExpertCommitteeItem[];
      totalElements: number;
      totalPages: number;
      size: number;
      number: number;
      numberOfElements: number;
      first: boolean;
      last: boolean;
      empty: boolean;
      pageable: {
        pageNumber: number;
        pageSize: number;
        sort: {
          sorted: boolean;
          empty: boolean;
          unsorted: boolean;
        };
        offset: number;
        paged: boolean;
        unpaged: boolean;
      };
      sort: {
        sorted: boolean;
        empty: boolean;
        unsorted: boolean;
      };
    };
  };
}

export const useExpertCommitteeListQuery = (params: ExpertCommitteeListParams) => {
  return useQuery({
    queryKey: ['ExpertCommitteeList', params],
    queryFn: async () => {
      try {
        // CORS 문제 해결을 위해 Next.js 프록시 사용
        const endpoint = `${COMMITTEE_MANAGEMENT_URL}/GetExpertCommitteeList`;

        const cleanParams: any = {
          tabPos3: params.tabPos3,
          page: params.page,
          size: params.size,
          sort: params.sort || 'regDate,desc',
        };

        if (params.searchValue1 !== undefined && params.searchValue1 !== null) {
          cleanParams.searchValue1 = params.searchValue1;
        }

        if (params.searchKeyword && params.searchKeyword.trim() !== '') {
          cleanParams.searchKeyword = params.searchKeyword.trim();
        }

        if (params.searchValue2 && params.searchValue2 !== '') {
          cleanParams.searchValue2 = params.searchValue2;
        }

        const response = await axios.get<ExpertCommitteeListResponse>(endpoint, { params: cleanParams });
        const data = response.data;

        if (data.status === 200 && data.result && data.result.expertCommitteeList) {
          return data.result.expertCommitteeList;
        }

        return {
          content: [],
          totalElements: 0,
          totalPages: 0,
          size: params.size,
          number: params.page,
          numberOfElements: 0,
          first: true,
          last: true,
          empty: true,
        };
      } catch (error: any) {
        console.error('전문위원회 목록 조회 에러:', error);
        return {
          content: [],
          totalElements: 0,
          totalPages: 0,
          size: params.size,
          number: params.page,
          numberOfElements: 0,
          first: true,
          last: true,
          empty: true,
        };
      }
    },
    staleTime: 1000 * 60 * 3,
    gcTime: 1000 * 60 * 5,
    retry: 0,
    refetchOnWindowFocus: false,
  });
};

/* ----------------------------- 📘 전문위원회 수정 ----------------------------- */
export interface UpdateExpertCommitteeParams {
  idx: string | number; // 전문위원회 고유번호
  status: string; // 위원회 상태 A:운영 B:정지 C:폐지
  cmtType: string; // 위원회 구분 A:JTC1 B:ISO C:IEC
  cmtName: string; // 위원회명(SC-NO)
  cmtNameKor: string; // SC 국문
  cmtNameEng: string; // SC 영문
  councilRef: string; // 기술심의회 카테고리 고유번호
  viewMenu: string; // 하위 메뉴 VIEW 배열 형식([]로 구분)
}

export interface UpdateExpertCommitteeResponse {
  status: number;
  result: {
    resultMsg: string;
  };
}

export const updateExpertCommittee = async (params: UpdateExpertCommitteeParams): Promise<UpdateExpertCommitteeResponse['result']> => {
  try {
    const endpoint = `${COMMITTEE_MANAGEMENT_URL}/basicInformation/UpdateExpertCommittee`;
    
    const response = await axios.put<UpdateExpertCommitteeResponse>(
      endpoint,
      null,
      { params }
    );

    if (response.data.status === 200) {
      return response.data.result;
    }

    throw new Error(response.data.result?.resultMsg || '전문위원회 수정에 실패했습니다.');
  } catch (error: any) {
    console.error('전문위원회 수정 에러:', error);
    throw error;
  }
};

/* ----------------------------- 📘 WG 목록 조회 ----------------------------- */
export interface WGListParams {
  no: string | number; // 전문위원회 고유번호 (TB_EXP_CMT_WG_REF)
  status?: string; // 상태 Y:ON N:OFF 전체:null
  page: number;
  size: number;
  sort?: string;
}

export interface WGItem {
  no: number;
  status: string;
  wgType: string;
  wgName: string;
  wgNameKor: string;
  wgNameEng: string;
  userName: string;
  regDate: string;
}

export interface WGListResponse {
  status: number;
  result: {
    wgUnitList: {
      content: WGItem[];
      totalElements: number;
      totalPages: number;
      size: number;
      number: number;
      numberOfElements: number;
      first: boolean;
      last: boolean;
      empty: boolean;
      pageable: {
        pageNumber: number;
        pageSize: number;
        sort: {
          sorted: boolean;
          empty: boolean;
          unsorted: boolean;
        };
        offset: number;
        paged: boolean;
        unpaged: boolean;
      };
      sort: {
        sorted: boolean;
        empty: boolean;
        unsorted: boolean;
      };
    };
  };
}

export const useWGListQuery = (params: WGListParams, enabled = true) => {
  return useQuery({
    queryKey: ['WGList', params],
    queryFn: async () => {
      try {
        const endpoint = `${COMMITTEE_MANAGEMENT_URL}/wgSettings/GetCmsWGList`;

        const cleanParams: any = {
          no: params.no,
          page: params.page,
          size: params.size,
        };

        if (params.status !== undefined && params.status !== null && params.status !== '') {
          cleanParams.status = params.status;
        }

        if (params.sort) {
          cleanParams.sort = params.sort;
        }

        const response = await axios.get<WGListResponse>(endpoint, { params: cleanParams });
        const data = response.data;

        if (data.status === 200 && data.result && data.result.wgUnitList) {
          return data.result.wgUnitList;
        }

        return {
          content: [],
          totalElements: 0,
          totalPages: 0,
          size: params.size,
          number: params.page,
          numberOfElements: 0,
          first: true,
          last: true,
          empty: true,
        };
      } catch (error: any) {
        console.error('WG 목록 조회 에러:', error);
        return {
          content: [],
          totalElements: 0,
          totalPages: 0,
          size: params.size,
          number: params.page,
          numberOfElements: 0,
          first: true,
          last: true,
          empty: true,
        };
      }
    },
    enabled,
    staleTime: 1000 * 60 * 3,
    gcTime: 1000 * 60 * 5,
    retry: 0,
    refetchOnWindowFocus: false,
  });
};

/* ----------------------------- 📘 WG 등록 ----------------------------- */
export interface InsertWGParams {
  tbExpCmtRef: string | number; // 전문위원회 관리 고유번호
  status: string; // 상태 Y:ON N:OFF
  wgType: string; // WG구분 A:WG B:AG C:AHG D:JWG
  wgName: string; // WG약어
  wgNameKor: string; // WG국문
  wgNameEng: string; // WG영문
  userId: string; // 등록자 아이디
}

export interface InsertWGResponse {
  status: number;
  result: {
    resultMsg: string;
  };
}

export const insertWG = async (params: InsertWGParams): Promise<InsertWGResponse['result']> => {
  try {
    const endpoint = `${COMMITTEE_MANAGEMENT_URL}/wgSettings/InsertCmsWG`;
    
    const response = await axios.post<InsertWGResponse>(
      endpoint,
      null,
      { params }
    );

    if (response.data.status === 200) {
      return response.data.result;
    }

    throw new Error(response.data.result?.resultMsg || 'WG 등록에 실패했습니다.');
  } catch (error: any) {
    console.error('WG 등록 에러:', error);
    throw error;
  }
};

/* ----------------------------- 📘 WG 수정 ----------------------------- */
export interface UpdateWGParams {
  idx: string | number; // WG 고유번호
  status: string; // 상태 Y:ON N:OFF
  wgType: string; // WG구분 A:WG B:AG C:AHG D:JWG
  wgName: string; // WG약어
  wgNameKor: string; // WG국문
  wgNameEng: string; // WG영문
}

export interface UpdateWGResponse {
  status: number;
  result: {
    resultMsg: string;
  };
}

export const updateWG = async (params: UpdateWGParams): Promise<UpdateWGResponse['result']> => {
  try {
    const endpoint = `${COMMITTEE_MANAGEMENT_URL}/wgSettings/UpdateCmsWG`;
    
    const response = await axios.put<UpdateWGResponse>(
      endpoint,
      null,
      { params }
    );

    if (response.data.status === 200) {
      return response.data.result;
    }

    throw new Error(response.data.result?.resultMsg || 'WG 수정에 실패했습니다.');
  } catch (error: any) {
    console.error('WG 수정 에러:', error);
    throw error;
  }
};

/* ----------------------------- 📘 WG 삭제 ----------------------------- */
export interface DeleteWGParams {
  idx: string | number; // WG 고유번호
}

export interface DeleteWGResponse {
  status: number;
  result: {
    resultMsg: string;
  };
}

export const deleteWG = async (params: DeleteWGParams): Promise<DeleteWGResponse['result']> => {
  try {
    const endpoint = `${COMMITTEE_MANAGEMENT_URL}/wgSettings/DeleteCmsWG`;
    
    const response = await axios.delete<DeleteWGResponse>(endpoint, { params });

    if (response.data.status === 200) {
      return response.data.result;
    }

    throw new Error(response.data.result?.resultMsg || 'WG 삭제에 실패했습니다.');
  } catch (error: any) {
    console.error('WG 삭제 에러:', error);
    throw error;
  }
};