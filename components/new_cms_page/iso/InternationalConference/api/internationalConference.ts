import axios from '@/lib/axios';

// CORS 문제 해결을 위해 Next.js 프록시 사용
// next.config.js 프록시: /api/iso/:path* → http://211.253.241.175:8050/api/v1/ISO/cms/:path*
const API_ROOT = `/api/iso`;
const INTERNATIONAL_CONFERENCE_URL = `${API_ROOT}/interdomesticConference`;

// 국제회의 목록 조회 파라미터
export interface InternationalMeetingListParams {
    searchValue1?: string | number; // 검색 대상 구분 (0: 전체)
    searchValue2?: string; // 위원회 구분 (A, B 등)
    searchValue3?: string | number; // 전문위원회 번호
    searchKeyword?: string; // 검색어
    page?: number; // 페이지 번호 (0-based)
    size?: number; // 페이지 크기
    sort?: string; // 정렬 기준
}

// 국제회의 목록 아이템
export interface InternationalMeetingItem {
    no?: number;
    useAt?: string;
    tbExpCmtRef?: number;
    confName?: string;
    confPeriodStart?: string;
    confPeriodEnd?: string;
    confType?: string;
    confAreaRef?: string | null;
    ptcpPeriodStart?: string;
    ptcpPeriodEnd?: string;
    cmtType?: string;
    cmtName?: string;
    confPlace?: string | null;
    ptcpCount?: number;
    regDate?: string;
    cityName?: string;
    wgName?: string | null;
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

// 국제회의 목록 응답
export interface InternationalMeetingListResponse {
    status: number;
    result: {
        internationalMeetingList: {
            content: InternationalMeetingItem[];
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

// 국제회의 기본정보 등록 파라미터 (Swagger InsertInternationalMeetingReqDTO 기준)
export interface InsertInternationalMeetingParams {
    no?: number; // 수정 시에만 필요
    useAt: string; // 사용여부 (Y/N) - 필수
    tbExpCmtRef: number; // 전문위원회 참조 - 필수
    confName: string; // 회의명 - 필수
    confPeriodStart: string; // 회의 시작일시 (yyyy-MM-dd HH:mm) - 필수
    confPeriodEnd: string; // 회의 종료일시 (yyyy-MM-dd HH:mm) - 필수
    confType: string; // 회의형태 (A, B 등) - 필수
    confAreaRef: string; // 회의지역 (예: EU-CH-Geneva) - 필수 (Swagger DTO 기준)
    ptcpPeriodStart: string; // 참여기간 시작 (yyyy-MM-dd HH:mm) - 필수 (Swagger DTO 기준)
    ptcpPeriodEnd: string; // 참여기간 종료 (yyyy-MM-dd HH:mm) - 필수 (Swagger DTO 기준)
}

// 국제회의 기본정보 등록 응답
export interface InsertInternationalMeetingResponse {
    status: number;
    result?: any;
}

// 국제회의 상세 조회 파라미터
export interface InternationalMeetingDetailParams {
    no: string | number; // 회의 번호
}

// 국제회의 상세 정보 (목록 아이템과 동일)
export interface InternationalMeetingDetail {
    no?: number;
    useAt?: string;
    tbExpCmtRef?: number;
    confName?: string;
    confPeriodStart?: string;
    confPeriodEnd?: string;
    confType?: string;
    confAreaRef?: string | null;
    ptcpPeriodStart?: string;
    ptcpPeriodEnd?: string;
    cmtType?: string;
    cmtName?: string;
    confPlace?: string | null;
    ptcpCount?: number;
    regDate?: string;
    cityName?: string;
    wgName?: string | null;
    [key: string]: any;
}

// 엑셀 다운로드 파라미터
export interface DownloadExcelParams {
    searchValue1?: string | number;
    searchValue2?: string;
    searchValue3?: string | number;
    searchKeyword?: string;
}

export const internationalConferenceApi = {
    // 국제회의 목록 조회
    getInternationalMeetingList: async (params?: InternationalMeetingListParams): Promise<InternationalMeetingListResponse['result']> => {
        // 필수 파라미터에 기본값 설정
        const apiParams: any = {
            searchValue1: params?.searchValue1 ?? 0,
            searchValue2: params?.searchValue2 ?? '',
            searchValue3: params?.searchValue3 ?? '',
            searchKeyword: params?.searchKeyword ?? '',
            page: params?.page ?? 0,
            size: params?.size ?? 10,
        };

        // 정렬 기준 추가
        if (params?.sort) {
            apiParams.sort = params.sort;
        }

        console.log('📋 [getInternationalMeetingList] API 요청 시작');
        console.log('  - URL:', `${INTERNATIONAL_CONFERENCE_URL}/GetInternationalMeetingList`);
        console.log('  - 파라미터:', apiParams);

        const res = await axios.get<InternationalMeetingListResponse>(
            `${INTERNATIONAL_CONFERENCE_URL}/GetInternationalMeetingList`,
            {
                params: apiParams,
                paramsSerializer: {
                    indexes: null,
                },
            }
        );

        console.log('✅ [getInternationalMeetingList] API 응답:', res.data);

        return res.data.result;
    },

    // 국제회의 기본정보 등록
    insertInternationalMeeting: async (params: InsertInternationalMeetingParams): Promise<InsertInternationalMeetingResponse> => {
        console.log('📝 [insertInternationalMeeting] API 요청 시작');
        console.log('  - URL:', `${INTERNATIONAL_CONFERENCE_URL}/interMeetingInformation/InsertInternationalMeeting`);
        console.log('  - 파라미터:', params);

        const res = await axios.post<InsertInternationalMeetingResponse>(
            `${INTERNATIONAL_CONFERENCE_URL}/interMeetingInformation/InsertInternationalMeeting`,
            params,
            {
                headers: {
                    'Content-Type': 'application/json;charset=UTF-8',
                },
            }
        );

        console.log('✅ [insertInternationalMeeting] API 응답:', res.data);

        return res.data;
    },

    // 국제회의 상세 조회 (목록에서 no를 사용하여 조회)
    getInternationalMeetingDetail: async (params: InternationalMeetingDetailParams): Promise<InternationalMeetingDetail | null> => {
        console.log('📋 [getInternationalMeetingDetail] API 요청 시작');
        console.log('  - no:', params.no);

        // 실제로는 별도의 상세 조회 API가 있을 수 있지만, 
        // 일단 목록 조회 API에서 해당 no의 데이터를 찾아 반환
        // 실제 구현 시 백엔드에 상세 조회 API가 있다면 그것을 사용
        const res = await axios.get<InternationalMeetingListResponse>(
            `${INTERNATIONAL_CONFERENCE_URL}/GetInternationalMeetingList`,
            {
                params: {
                    page: 0,
                    size: 100,
                },
                paramsSerializer: {
                    indexes: null,
                },
            }
        );

        const item = res.data.result.internationalMeetingList.content.find((item) => item.no === Number(params.no));
        console.log('✅ [getInternationalMeetingDetail] 상세 데이터:', item);

        return item || null;
    },

    // 엑셀 다운로드 - 국제 회의 일정
    downloadInternationalMeetingScheduleExcelList: async (): Promise<Blob> => {
        console.log('📥 [downloadInternationalMeetingScheduleExcelList] API 요청 시작');
        console.log('  - URL:', `${INTERNATIONAL_CONFERENCE_URL}/DownloadInternationalMeetingScheduleExcelList`);

        const res = await axios.get(`${INTERNATIONAL_CONFERENCE_URL}/DownloadInternationalMeetingScheduleExcelList`, {
            responseType: 'blob',
        });

        console.log('✅ [downloadInternationalMeetingScheduleExcelList] API 응답 받음');
        console.log('  - Blob 크기:', res.data.size, 'bytes');

        return res.data;
    },

    // 엑셀 다운로드 - 국제 표준화 위원회 (검색 조건 포함)
    downloadInternationalStandardMeetingExcelList: async (params?: DownloadExcelParams): Promise<Blob> => {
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
        if (params?.searchKeyword) {
            apiParams.searchKeyword = params.searchKeyword;
        }

        console.log('📥 [downloadInternationalStandardMeetingExcelList] API 요청 시작');
        console.log('  - URL:', `${INTERNATIONAL_CONFERENCE_URL}/DownloadInternationalMeetingExcelList`);
        console.log('  - 파라미터:', apiParams);

        const res = await axios.get(`${INTERNATIONAL_CONFERENCE_URL}/DownloadInternationalMeetingExcelList`, {
            params: apiParams,
            responseType: 'blob',
        });

        console.log('✅ [downloadInternationalStandardMeetingExcelList] API 응답 받음');
        console.log('  - Blob 크기:', res.data.size, 'bytes');

        return res.data;
    },
};

export default internationalConferenceApi;

