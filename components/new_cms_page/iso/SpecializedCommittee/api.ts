'use client';

import { useApi } from '@/services/apiService';
import { useQuery } from '@tanstack/react-query';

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
  const { getData } = useApi();

  return useQuery({
    queryKey: ['ExpertCommitteeList', params],
    queryFn: async () => {
      try {
        // CORS 문제 해결을 위해 Next.js 프록시 사용
        const endpoint = `/api/iso/committeeManagement/GetExpertCommitteeList`;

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

        const response = await getData<ExpertCommitteeListResponse>(endpoint, cleanParams);
        const data = response as any;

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