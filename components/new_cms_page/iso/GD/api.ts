'use client';

import { useApi } from '@/services/apiService';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

/* ----------------------------- 📘 GD 목록 조회 ----------------------------- */

export interface GDListParams {
  searchKeyword?: string; // 검색어
  searchValue1?: string; // 검색 구분 (0:전체,1:ID,2:이름,3:소속)
  searchValue2?: string; // 회원구분
  searchValue3?: string; // 위원회 구분
  searchValue4?: string; // 위원회 Ref
  searchValue5?: string; // WG Ref
  searchValue6?: string; // 상태
  searchValue7?: string; // 등록일 종료 (YYYY-MM-DD)
  searchValue8?: string; // 등록일 시작 (YYYY-MM-DD)
  page: number;
  size: number;
  sort: string;
}

export interface GDItem {
  no: number;
  memberType: string;
  createType: string;
  gdId: string;
  gdName: string;
  gdContact: string;
  gdRepMail: string;
  gdDepartmentKor: string;
  cmtTypeArr: string;
  cmtNameArr: string;
  gdCmtType: string;
  gdCmtName: string;
  gdWgName: string;
  acquireDate: string;
  regDate: string;
  status: string;
}

export interface GDListResponse {
  status: number;
  result: {
    gdList: {
      content: GDItem[];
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

export const useGDListQuery = (params: GDListParams, enabled = true) => {
  const { getData } = useApi();

  return useQuery({
    queryKey: ['GDList', params],
    queryFn: async () => {
      // CORS 문제 해결을 위해 Next.js 프록시 사용
      const endpoint = `/api/iso/gdManagement/GetGDList`;
      const response = await getData<GDListResponse>(endpoint, params);

      const data = response as any;
      if (data.status === 200 && data.result && data.result.gdList) {
        return data.result.gdList;
      }
      throw new Error('Invalid response format');
    },
    enabled,
    staleTime: 1000 * 60 * 3,
    retry: 1,
  });
};

/* ----------------------------- 📘 GD 등록 ----------------------------- */

export interface InsertGDParams {
  status: string;
  memberType: string;
  loginId: string;
  tbExpCmtRefArr: string;
  gdId: string;
  gdName: string;
  gdContact: string;
  gdRepMail: string;
  gdDepartmentKor: string;
  gdDepartmentEng: string;
  gdJobPosition: string;
  gdCall: string;
  gdInterest: string;
  gdCmtType: string;
  gdTbExpCmtRef: string;
  gdTbExpCmtWgRef: string;
  contents1: string;
  contents2: string;
  contents3: string;
  userId: string;
}

export interface InsertGDResponse {
  status: number;
  result: {
    resultMsg: string;
  };
}

/** ✅ GD 등록 API (최종 안정화 버전) */
export const insertGD = async (params: InsertGDParams): Promise<InsertGDResponse> => {
  // CORS 문제 해결을 위해 Next.js 프록시 사용
  const endpoint = `/api/iso/gdManagement/InsertGD`;

  try {
    const response = await axios.post<InsertGDResponse>(endpoint, null, { params });

    // 서버가 200 OK이지만 body가 비어 있을 경우
    if (!response.data || Object.keys(response.data).length === 0) {
      return {
        status: 200,
        result: { resultMsg: 'GD 등록이 성공적으로 완료되었습니다.' },
      };
    }

    // 응답이 문자열이면 JSON 파싱 시도
    if (typeof response.data === 'string') {
      try {
        return JSON.parse(response.data);
      } catch {
        return {
          status: 200,
          result: { resultMsg: 'GD 등록이 성공적으로 완료되었습니다.' },
        };
      }
    }

    return response.data;
  } catch (error: any) {
    const resultMsg =
      error?.response?.data?.result?.resultMsg ||
      error?.response?.data?.message ||
      'GD 등록 중 오류가 발생했습니다.';

    return {
      status: error?.response?.status || 500,
      result: { resultMsg },
    };
  }
};

/* ----------------------------- 📘 GD 엑셀 다운로드 ----------------------------- */

export interface DownloadGDExcelParams {
  searchKeyword?: string;
  searchValue1?: string;
  searchValue2?: string;
  searchValue3?: string;
  searchValue4?: string;
  searchValue5?: string;
  searchValue6?: string;
  searchValue7?: string;
  searchValue8?: string;
}

export const useDownloadGDExcel = () => {
  const downloadExcel = async (
    params: DownloadGDExcelParams,
  ): Promise<{ blob: Blob; fileName: string }> => {
    // CORS 문제 해결을 위해 Next.js 프록시 사용
    const endpoint = `/api/iso/gdManagement/DownloadGDExcelList`;

    // 빈 값 제거한 파라미터 생성
    const cleanParams: any = {};
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        cleanParams[key] = value;
      }
    });

    try {
      const response = await axios.get(endpoint, {
        params: cleanParams,
        responseType: 'blob',
        headers: {
          Accept:
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel, application/octet-stream',
        },
        timeout: 60000,
      });

      if (response.data.size === 0) {
        throw new Error('서버에서 빈 파일을 반환했습니다. 데이터를 확인해주세요.');
      }

      const contentDisposition = response.headers['content-disposition'];
      let fileName = 'GD_목록.xlsx';

      if (contentDisposition) {
        if (contentDisposition.includes("filename*=UTF-8''")) {
          fileName = contentDisposition.split("filename*=UTF-8''")[1].replace(/"/g, '');
        } else {
          const matches = /filename=([^;]+)/.exec(contentDisposition);
          if (matches?.[1]) {
            fileName = matches[1].replace(/"/g, '');
          }
        }
        fileName = decodeURIComponent(fileName);
      }

      const blob = new Blob([response.data], {
        type:
          response.headers['content-type'] ||
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });

      return { blob, fileName };
    } catch (error) {
      console.error('[GD Excel Download 에러]', error);
      throw error;
    }
  };

  return { downloadExcel };
};
