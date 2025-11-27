'use client';

import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

// CORS 문제 해결을 위해 Next.js 프록시 사용
// next.config.js 프록시: /api/iso/:path* → http://211.253.241.175:8050/api/v1/ISO/cms/:path*
// 예: /api/iso/gdManagement/GetGDList → http://211.253.241.175:8050/api/v1/ISO/cms/gdManagement/GetGDList
const API_ROOT = `/api/iso`;
const GD_MANAGEMENT_URL = `${API_ROOT}/gdManagement`;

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
  return useQuery({
    queryKey: ['GDList', params],
    queryFn: async () => {
      try {
        // CORS 문제 해결을 위해 Next.js 프록시 사용
        const endpoint = `${GD_MANAGEMENT_URL}/GetGDList`;

        const cleanParams: any = {
          page: params.page,
          size: params.size,
          sort: params.sort || 'regDate,desc',
        };

        if (params.searchKeyword && params.searchKeyword.trim() !== '') {
          cleanParams.searchKeyword = params.searchKeyword.trim();
        }

        if (params.searchValue1 !== undefined && params.searchValue1 !== null) {
          cleanParams.searchValue1 = params.searchValue1;
        }

        if (params.searchValue2 && params.searchValue2 !== '') {
          cleanParams.searchValue2 = params.searchValue2;
        }

        if (params.searchValue3 && params.searchValue3 !== '') {
          cleanParams.searchValue3 = params.searchValue3;
        }

        if (params.searchValue4 && params.searchValue4 !== '') {
          cleanParams.searchValue4 = params.searchValue4;
        }

        if (params.searchValue5 && params.searchValue5 !== '') {
          cleanParams.searchValue5 = params.searchValue5;
        }

        if (params.searchValue6 && params.searchValue6 !== '') {
          cleanParams.searchValue6 = params.searchValue6;
        }

        if (params.searchValue7 && params.searchValue7 !== '') {
          cleanParams.searchValue7 = params.searchValue7;
        }

        if (params.searchValue8 && params.searchValue8 !== '') {
          cleanParams.searchValue8 = params.searchValue8;
        }

        const response = await axios.get<GDListResponse>(endpoint, { params: cleanParams });
        const data = response.data;

        if (data.status === 200 && data.result && data.result.gdList) {
          const gdList = data.result.gdList;

          // 중복 데이터 확인 및 로깅
          if (gdList.content && gdList.content.length > 0) {
            const uniqueNos = new Set<number>();
            const duplicates: number[] = [];

            gdList.content.forEach((item) => {
              if (uniqueNos.has(item.no)) {
                duplicates.push(item.no);
              } else {
                uniqueNos.add(item.no);
              }
            });

            if (duplicates.length > 0) {
              console.warn('⚠️ [GD 목록] 중복 데이터 발견:', {
                duplicates,
                totalCount: gdList.content.length,
                uniqueCount: uniqueNos.size,
                duplicateCount: duplicates.length,
              });
            }

            // 중복 제거: no 기준으로 첫 번째 항목만 유지
            const uniqueContent = gdList.content.filter((item, index, self) =>
              index === self.findIndex((t) => t.no === item.no)
            );

            if (uniqueContent.length !== gdList.content.length) {
              console.warn('🔧 [GD 목록] 중복 제거 적용:', {
                originalCount: gdList.content.length,
                uniqueCount: uniqueContent.length,
                removedCount: gdList.content.length - uniqueContent.length,
              });

              return {
                ...gdList,
                content: uniqueContent,
                totalElements: uniqueContent.length,
                numberOfElements: uniqueContent.length,
              };
            }
          }

          return gdList;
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
        console.error('GD 목록 조회 에러:', error);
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
  try {
    // CORS 문제 해결을 위해 Next.js 프록시 사용
    const endpoint = `${GD_MANAGEMENT_URL}/InsertGD`;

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
    console.error('GD 등록 에러:', error);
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

/* ----------------------------- 📘 GD 해제 ----------------------------- */

export interface UpdateGDParams {
  no: number; // 고유번호
}

export interface UpdateGDResponse {
  status: number;
  result: {
    resultMsg: string;
  };
}

/**
 * GD 해제 API
 */
export const updateGD = async (params: UpdateGDParams): Promise<UpdateGDResponse> => {
  try {
    // CORS 문제 해결을 위해 Next.js 프록시 사용
    const endpoint = `${GD_MANAGEMENT_URL}/UpdateGD`;

    console.log('🔵 [GD 해제] API 호출 시작:', { endpoint, no: params.no });

    const response = await axios.put<UpdateGDResponse>(endpoint, null, {
      params: { no: params.no },
    });

    console.log('✅ [GD 해제] API 호출 성공:', response.data);

    return response.data;
  } catch (error: any) {
    console.error('❌ [GD 해제] API 호출 실패:', error);
    console.error('❌ [GD 해제] 에러 상세:', {
      message: error?.message,
      status: error?.response?.status,
      data: error?.response?.data,
      config: error?.config,
    });

    const resultMsg =
      error?.response?.data?.result?.resultMsg ||
      error?.response?.data?.message ||
      error?.message ||
      'GD 해제 중 오류가 발생했습니다.';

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
    const endpoint = `${GD_MANAGEMENT_URL}/DownloadGDExcelList`;

    // 빈 값 제거한 파라미터 생성
    const cleanParams: any = {};
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        cleanParams[key] = value;
      }
    });

    console.log('📥 [GD Excel Download] 요청:', { endpoint, params: cleanParams });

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

      console.log('✅ [GD Excel Download] 성공:', { fileName, blobSize: blob.size });

      return { blob, fileName };
    } catch (error) {
      console.error('❌ [GD Excel Download] 에러:', error);
      throw error;
    }
  };

  return { downloadExcel };
};
