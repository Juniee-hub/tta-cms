import axios from '@/lib/axios';

// CORS 문제 해결을 위해 Next.js 프록시 사용
const API_ROOT = `/api/iso`;
const INTERNATIONAL_CONFERENCE_URL = `${API_ROOT}/interdomesticConference`;

// 국제회의 목록 조회 파라미터
export interface InternationalMeetingListParams {
    searchValue1?: string; // 검색 대상 구분 (0:전체, 1:회의명, 2:지역, 3:도시, 4:WG)
    searchValue2?: string; // 위원회 구분 (A:JTC1, B:SC 등)
    searchValue3?: string; // 위원회 번호
    searchKeyword?: string; // 검색어
    page?: number; // 페이지 번호 (0-based)
    size?: number; // 페이지 크기
    sort?: string[]; // 정렬 기준
}

// 국제회의 목록 아이템
export interface InternationalMeetingItem {
    no?: number;
    committeeType?: string;
    specializedCommitteeType?: string;
    meetingName?: string;
    startDate?: string;
    endDate?: string;
    meetingType?: string;
    region?: string;
    city?: string;
    wgGroup?: string;
    totalParticipants?: number;
    useAt?: string;
    createdDate?: string;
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

// 회의 결과 목록 조회 파라미터
export interface InterMeetingResultListParams {
    no: string | number; // 회의 목록에서 선택된 국제회의 NO (필수)
    page?: number; // 페이지 번호 (0-based)
    size?: number; // 페이지 크기
    sort?: string[]; // 정렬 기준
}

// 회의 결과 아이템
export interface InterMeetingResultItem {
    resultNo?: number;
    title?: string;
    fileInfo?: {
        fileId: number;
        fileName: string;
        groupId: number;
    };
    createdDate?: string;
    [key: string]: any;
}

// 회의 결과 목록 응답
export interface InterMeetingResultListResponse {
    status: number;
    result: {
        interMeetingResultList: {
            content: InterMeetingResultItem[];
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
    searchKeyword?: string;
}

export const internationalConferenceApi = {
    // 국제회의 목록 조회
    getInternationalMeetingList: async (params?: InternationalMeetingListParams): Promise<InternationalMeetingListResponse['result']> => {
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
        if (params?.searchKeyword) {
            apiParams.searchKeyword = params.searchKeyword;
        }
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

    // 회의 결과 목록 조회
    getInterMeetingResultList: async (params: InterMeetingResultListParams): Promise<InterMeetingResultListResponse['result']> => {
        const apiParams: any = {
            no: params.no,
            page: params?.page ?? 0,
            size: params?.size ?? 10,
        };

        if (params?.sort) {
            apiParams.sort = params.sort;
        }

        console.log('📄 [getInterMeetingResultList] API 요청 시작');
        console.log('  - URL:', `${INTERNATIONAL_CONFERENCE_URL}/interMeetingResults/GetInterMeetingResultList`);
        console.log('  - 파라미터:', apiParams);

        const res = await axios.get<InterMeetingResultListResponse>(
            `${INTERNATIONAL_CONFERENCE_URL}/interMeetingResults/GetInterMeetingResultList`,
            {
                params: apiParams,
                paramsSerializer: {
                    indexes: null,
                },
            }
        );

        console.log('✅ [getInterMeetingResultList] API 응답:', res.data);

        return res.data.result;
    },

    // 국제회의 목록 엑셀 다운로드
    downloadInternationalMeetingExcelList: async (params?: DownloadExcelParams): Promise<Blob> => {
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

        console.log('🔽 [downloadInternationalMeetingExcelList] API 요청 시작');
        console.log('  - URL:', `${INTERNATIONAL_CONFERENCE_URL}/DownloadInternationalMeetingExcelList`);
        console.log('  - 파라미터:', apiParams);

        const res = await axios.get(`${INTERNATIONAL_CONFERENCE_URL}/DownloadInternationalMeetingExcelList`, {
            params: apiParams,
            responseType: 'blob',
        });

        console.log('✅ [downloadInternationalMeetingExcelList] API 응답 받음');
        console.log('  - Blob 크기:', res.data.size, 'bytes');

        return res.data;
    },

    // 국제 회의 일정 목록 엑셀 다운로드
    downloadInternationalMeetingScheduleExcelList: async (): Promise<Blob> => {
        console.log('🔽 [downloadInternationalMeetingScheduleExcelList] API 요청 시작');
        console.log('  - URL:', `${INTERNATIONAL_CONFERENCE_URL}/DownloadInternationalMeetingScheduleExcelList`);

        const res = await axios.get(`${INTERNATIONAL_CONFERENCE_URL}/DownloadInternationalMeetingScheduleExcelList`, {
            responseType: 'blob',
        });

        console.log('✅ [downloadInternationalMeetingScheduleExcelList] API 응답 받음');
        console.log('  - Blob 크기:', res.data.size, 'bytes');

        return res.data;
    },
};

export default internationalConferenceApi;

