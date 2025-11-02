import axios from '@/lib/axios';

// CORS 문제 해결을 위해 Next.js 프록시 사용
const API_ROOT = `/api/iso`;
const NATIONAL_STANDARD_URL = `${API_ROOT}/nationalStandardMng`;

// 국가표준관리 목록 조회 파라미터
export interface NationalStandardListParams {
    searchValue1?: string; // 검색조건: 0=전체,1=표준번호,2=표준명
    searchValue2?: string; // 위원회 구분
    searchValue3?: string; // 전문위원회 고유번호
    searchValue4?: string; // 제정일자 시작 (YYYY-MM-DD)
    searchValue5?: string; // 제정일자 종료 (YYYY-MM-DD)
    searchValue6?: string; // 상태 : A:제정, B:개정, C:확인, D:폐지, E:이관
    searchValue7?: string; // 확인일자 시작 (YYYY-MM-DD)
    searchValue8?: string; // 확인일자 종료 (YYYY-MM-DD)
    searchKeyword?: string; // 검색어
    excelVer?: string; // 엑셀 버전
    page?: number; // 페이지 번호 (0-based)
    size?: number; // 페이지 크기
    sort?: string[]; // 정렬 기준
}

// 국가표준관리 목록 아이템
export interface NationalStandardItem {
    no?: number;
    cmtType?: string; // 위원회 구분
    cmtName?: string; // 전문위원회
    stdNo?: string; // 표준번호
    stdName?: string; // 표준명
    enactDate?: string; // 제정일
    revisionDate?: string; // 개정일
    confirmDate?: string; // 확인일
    status?: string; // 상태
    [key: string]: any;
}

// 페이지 정보
export interface Pageable {
    sort: {
        sorted: boolean;
        unsorted: boolean;
        empty: boolean;
    };
    pageNumber: number;
    pageSize: number;
    offset: number;
    paged: boolean;
    unpaged: boolean;
}

// 국가표준관리 목록 응답
export interface NationalStandardListResponse {
    status: number;
    result: {
        nationalStandardList: {
            content: NationalStandardItem[];
            pageable: Pageable;
            last: boolean;
            totalElements: number;
            totalPages: number;
            sort: {
                sorted: boolean;
                unsorted: boolean;
                empty: boolean;
            };
            first: boolean;
            numberOfElements: number;
            size: number;
            number: number;
            empty: boolean;
        };
    };
}

// 엑셀 다운로드 파라미터
export interface DownloadExcelParams {
    searchValue1?: string;
    searchValue2?: string;
    searchValue3?: string;
    searchValue4?: string;
    searchValue5?: string;
    searchValue6?: string;
    searchValue7?: string;
    searchValue8?: string;
    searchKeyword?: string;
}

// 삭제 파라미터
export interface DeleteNationalStandardParams {
    no: number; // 삭제할 국가표준의 고유번호
}

// 엑셀 업로드 파라미터
export interface UploadExcelParams {
    excelFile: File;
}

export const nationalStandardApi = {
    // 국가표준관리 목록 조회
    getNationalStandardList: async (params?: NationalStandardListParams): Promise<NationalStandardListResponse['result']> => {
        const apiParams: any = {
            page: params?.page ?? 0,
            size: params?.size ?? 10,
        };

        // 선택적 파라미터 추가
        if (params?.searchValue1) {
            apiParams.searchValue1 = params.searchValue1;
        }
        if (params?.searchValue2) {
            apiParams.searchValue2 = params.searchValue2;
        }
        if (params?.searchValue3) {
            apiParams.searchValue3 = params.searchValue3;
        }
        if (params?.searchValue4) {
            apiParams.searchValue4 = params.searchValue4;
        }
        if (params?.searchValue5) {
            apiParams.searchValue5 = params.searchValue5;
        }
        if (params?.searchValue6) {
            apiParams.searchValue6 = params.searchValue6;
        }
        if (params?.searchValue7) {
            apiParams.searchValue7 = params.searchValue7;
        }
        if (params?.searchValue8) {
            apiParams.searchValue8 = params.searchValue8;
        }
        if (params?.searchKeyword) {
            apiParams.searchKeyword = params.searchKeyword;
        }
        if (params?.excelVer) {
            apiParams.excelVer = params.excelVer;
        }
        if (params?.sort) {
            apiParams.sort = params.sort;
        }

        console.log('📋 [getNationalStandardList] API 요청 시작');
        console.log('  - URL:', `${NATIONAL_STANDARD_URL}/GetCmsNationalStandardList`);
        console.log('  - 파라미터:', apiParams);

        const res = await axios.get<NationalStandardListResponse>(
            `${NATIONAL_STANDARD_URL}/GetCmsNationalStandardList`,
            {
                params: apiParams,
                paramsSerializer: {
                    indexes: null,
                },
            }
        );

        console.log('✅ [getNationalStandardList] API 응답:', res.data);

        return res.data.result;
    },

    // 국가표준관리 엑셀 다운로드
    downloadNationalStandardExcel: async (params?: DownloadExcelParams): Promise<Blob> => {
        const apiParams: any = {};

        // 선택적 파라미터 추가
        if (params?.searchValue1) {
            apiParams.searchValue1 = params.searchValue1;
        }
        if (params?.searchValue2) {
            apiParams.searchValue2 = params.searchValue2;
        }
        if (params?.searchValue3) {
            apiParams.searchValue3 = params.searchValue3;
        }
        if (params?.searchValue4) {
            apiParams.searchValue4 = params.searchValue4;
        }
        if (params?.searchValue5) {
            apiParams.searchValue5 = params.searchValue5;
        }
        if (params?.searchValue6) {
            apiParams.searchValue6 = params.searchValue6;
        }
        if (params?.searchValue7) {
            apiParams.searchValue7 = params.searchValue7;
        }
        if (params?.searchValue8) {
            apiParams.searchValue8 = params.searchValue8;
        }
        if (params?.searchKeyword) {
            apiParams.searchKeyword = params.searchKeyword;
        }

        console.log('🔽 [downloadNationalStandardExcel] API 요청 시작');
        console.log('  - URL:', `${NATIONAL_STANDARD_URL}/DownloadNationalStandardExcel`);
        console.log('  - 파라미터:', apiParams);

        const res = await axios.get(`${NATIONAL_STANDARD_URL}/DownloadNationalStandardExcel`, {
            params: apiParams,
            responseType: 'blob',
        });

        console.log('✅ [downloadNationalStandardExcel] API 응답 받음');
        console.log('  - Blob 크기:', res.data.size, 'bytes');

        return res.data;
    },

    // 국가표준 삭제
    deleteNationalStandard: async (no: number): Promise<any> => {
        console.log('🗑️ [deleteNationalStandard] API 요청 시작');
        console.log('  - URL:', `${NATIONAL_STANDARD_URL}/DeleteNationalStandard`);
        console.log('  - no:', no);

        const res = await axios.delete(
            `${NATIONAL_STANDARD_URL}/DeleteNationalStandard`,
            {
                params: { no },
            }
        );

        console.log('✅ [deleteNationalStandard] API 응답:', res.data);

        return res.data;
    },

    // 엑셀 업로드 (NotificationYard 패턴 참고)
    uploadExcelFile: async (file: File): Promise<any> => {
        console.log('📤 [uploadExcelFile] API 요청 시작');
        console.log('  - URL:', `${NATIONAL_STANDARD_URL}/UploadExcelFile`);
        console.log('  - 파일명:', file.name);
        console.log('  - 파일 타입:', file.type);
        console.log('  - 파일 크기:', file.size, 'bytes');

        const formData = new FormData();
        
        // NotificationYard와 동일한 패턴: 파일을 FormData에 append
        formData.append('file', file);

        console.log('  - FormData 내용:');
        for (const pair of formData.entries()) {
            console.log('   ', pair[0], ':', pair[1]);
        }

        const res = await axios.post(
            `${NATIONAL_STANDARD_URL}/UploadExcelFile`,
            formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            }
        );

        console.log('✅ [uploadExcelFile] API 응답:', res.data);

        return res.data;
    },
};

export default nationalStandardApi;

