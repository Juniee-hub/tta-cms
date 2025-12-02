import axios from '@/lib/axios';

// CORS 문제 해결을 위해 Next.js 프록시 사용
const API_ROOT = `/api/iso`;
const DOMESTIC_CONFERENCE_URL = `${API_ROOT}/domesticConference`;
const INTER_DOMESTIC_CONFERENCE_URL = `${API_ROOT}/interdomesticConference`;

// 국내회의 목록 조회 파라미터
export interface DomesticMeetingListParams {
    searchValue1?: string; // 검색 대상 구분 (0:전체, 1:회의명, 2:회의장소, 3:첨부파일명, 4:회의내용)
    searchValue2?: string; // 위원회 구분 (A:JTC1, B:SC 등)
    searchValue3?: string; // 위원회 번호
    searchKeyword?: string; // 검색어
    page?: number; // 페이지 번호 (0-based)
    size?: number; // 페이지 크기
    sort?: string[]; // 정렬 기준
}

// 국내회의 목록 아이템
export interface DomesticMeetingItem {
    no?: number;
    cmtType?: string; // 위원회 구분
    cmtName?: string; // 전문위원회
    confName?: string; // 회의명
    confType?: string; // 회의형태
    confPeriodStart?: string; // 회의 시작일시
    confPeriodEnd?: string; // 회의 종료일시
    confPlace?: string; // 회의장소
    ptcpCount?: number; // 총 참여인원
    useAt?: string; // 사용여부
    regDate?: string; // 등록일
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

// 국내회의 목록 응답
export interface DomesticMeetingListResponse {
    status: number;
    result: {
        domesticMeetingList: {
            content: DomesticMeetingItem[];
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

// 국내회의 상세 정보
export interface DomesticMeetingDetail {
    no?: number;
    cmtType?: string;
    cmtName?: string;
    confName?: string;
    confType?: string;
    confPeriodStart?: string;
    confPeriodEnd?: string;
    confPlace?: string;
    ptcpCount?: number;
    ptcpTerm?: string;
    ctbTerm?: string;
    useAt?: string;
    regDate?: string;
    [key: string]: any;
}

// 국내회의 상세 조회 응답
export interface DomesticMeetingDetailResponse {
    status: number;
    result: DomesticMeetingDetail | null;
}

// 국내회의 등록/수정 파라미터 (Swagger InsertDomesticMeetingReqDTO 기준)
export interface UpdateDomesticMeetingParams {
    no?: number; // 수정 시에만 필요
    useAt: string; // 사용여부 (Y/N) - 필수
    tbExpCmtRef: number; // 전문위원회 참조 - 필수
    cmtType?: string; // 위원회 구분
    cmtName?: string; // 전문위원회명
    confName: string; // 회의명 - 필수
    confType: string; // 회의형태 - 필수
    confPeriodStart: string; // 회의 시작일시 (yyyy-MM-dd HH:mm) - 필수
    confPeriodEnd: string; // 회의 종료일시 (yyyy-MM-dd HH:mm) - 필수
    confPlace?: string; // 회의장소
    ptcpCount?: number; // 총 참여인원
    ptcpPeriodStart?: string; // 참여기간 시작 (yyyy-MM-dd HH:mm)
    ptcpPeriodEnd?: string; // 참여기간 종료 (yyyy-MM-dd HH:mm)
}

// 회의 안건 조회 응답
export interface MeetingAgendaResponse {
    status: number;
    result: any;
}

// 회의 기고서 목록 조회 파라미터
export interface MeetingContributionListParams {
    tbCbConfRef: string | number; // 회의 고유번호
    ctbType?: string; // 기고서 유형 (기본값: A)
    ctbGubun?: string; // 기고서 구분 (기본값: A)
    page?: number;
    size?: number;
    sort?: string[];
}

// 회의 기고서 목록 응답
export interface MeetingContributionListResponse {
    status: number;
    result: {
        contributionList: {
            content: any[];
            pageable: Pageable;
            last: boolean;
            totalElements: number;
            totalPages: number;
            sort: any;
            first: boolean;
            numberOfElements: number;
            size: number;
            number: number;
            empty: boolean;
        };
    };
}

// 기고서 상세 조회 응답
export interface ContributionDetailResponse {
    status: number;
    result: any;
}

// 기고서 삽입 파라미터
export interface InsertContributionParams {
    tbCbConfRef: string | number; // 국내회의 고유번호
    tbExpCmtRef?: string | number; // 전문위원회 관리 고유번호
    ctbType?: string; // 기고서 유형 (기본값: A)
    ctbGubun?: string; // 기고서 구분 (기본값: A)
    ctbVali?: string; // 기고서 유효 여부 (기본값: N)
    ctbNameKor?: string; // 기고서명(국문)
    ctbNameEng?: string; // 기고서명(영문)
    ctbOrder?: number; // 기고서 일련번호
    submitDate?: string; // 제출일 (YYYY-MM-DD)
    ctbField?: string; // A:산업계, B:연구기관, C:학계, D:협회단체, E:시험인증기관
    ctbNature?: string; // A:보고서, B:코멘트, C:NP제안, D:정책전략
    fileId?: number; // 파일 ID
    fileName?: string; // 파일명
    groupId?: string; // 그룹 ID
    registrants?: string; // 등록자 정보 목록
}

// 기고서 수정 파라미터
export interface UpdateContributionParams {
    no: string | number; // 수정할 기고서의 고유번호
    tbCbConfRef: string | number;
    tbExpCmtRef?: string | number;
    ctbType?: string;
    ctbGubun?: string;
    ctbNameKor?: string;
    ctbNameEng?: string;
    ctbOrder?: number;
    submitDate?: string;
    ctbField?: string;
    ctbNature?: string;
    groupId?: string;
    registrants?: string;
}

// 기고서 삭제 파라미터
export interface DeleteContributionParams {
    no: string | number; // 삭제할 기고서의 고유번호
    ctbType?: string;
    ctbGubun?: string;
}

// 회의 안건 조회 응답
export interface MeetingAgendaItem {
    fileId?: number;
    groupId?: string;
    originalName?: string;
    ext?: string;
    contentType?: string;
    fileSize?: number;
    downCnt?: number;
}

// 회의 안건 삽입 파라미터
export interface InsertMeetingAgendaParams {
    no: number; // 회의 목록에서 선택된 국내회의 NO
    fileId: string; // 파일의 그룹 ID (COM_FILE.GROUP_ID)
}

// 회의 안건 수정 파라미터
export interface UpdateMeetingAgendaParams {
    no: number; // 회의 목록에서 선택된 국내회의 NO
    fileId: string; // 파일의 그룹 ID (COM_FILE.GROUP_ID)
}

// 회의 안건 삭제 파라미터
export interface DeleteMeetingAgendaParams {
    no: number; // 회의 목록에서 선택된 국내회의 NO
}

// 회의 결과 삭제 파라미터
export interface DeleteMeetingResultParams {
    no: string | number; // 회의 목록에서 선택된 국내회의 NO
    fileId: string; // 파일의 그룹 ID
}

// 회의 결과 목록 응답
export interface MeetingResultListResponse {
    status: number;
    result: any;
}

export const domesticConferenceApi = {
    // 국내회의 목록 조회
    getDomesticMeetingList: async (params?: DomesticMeetingListParams): Promise<DomesticMeetingListResponse['result']> => {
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

        console.log('📋 [getDomesticMeetingList] API 요청 시작');
        console.log('  - URL:', `${DOMESTIC_CONFERENCE_URL}/GetDomesticMeetingList`);
        console.log('  - 파라미터:', apiParams);

        const res = await axios.get<DomesticMeetingListResponse>(
            `${DOMESTIC_CONFERENCE_URL}/GetDomesticMeetingList`,
            {
                params: apiParams,
                paramsSerializer: {
                    indexes: null,
                },
            }
        );

        console.log('✅ [getDomesticMeetingList] API 응답:', res.data);

        return res.data.result;
    },

    // 국내회의 목록 엑셀 다운로드
    downloadDomesticMeetingExcelList: async (params?: DownloadExcelParams): Promise<Blob> => {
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

        console.log('🔽 [downloadDomesticMeetingExcelList] API 요청 시작');
        console.log('  - URL:', `${DOMESTIC_CONFERENCE_URL}/DownloadDomesticMeetingExcelList`);
        console.log('  - 파라미터:', apiParams);

        const res = await axios.get(`${DOMESTIC_CONFERENCE_URL}/DownloadDomesticMeetingExcelList`, {
            params: apiParams,
            responseType: 'blob',
        });

        console.log('✅ [downloadDomesticMeetingExcelList] API 응답 받음');
        console.log('  - Blob 크기:', res.data.size, 'bytes');

        return res.data;
    },

    // 국내회의 상세 조회 (목록에서 no를 사용하여 조회)
    getDomesticMeetingDetail: async (no: string | number): Promise<DomesticMeetingDetail | null> => {
        console.log('📋 [getDomesticMeetingDetail] API 요청 시작');
        console.log('  - no:', no);

        // 실제로는 별도의 상세 조회 API가 있을 수 있지만, 
        // 일단 목록 조회 API에서 해당 no의 데이터를 찾아 반환
        // 실제 구현 시 백엔드에 상세 조회 API가 있다면 그것을 사용
        const res = await axios.get<DomesticMeetingListResponse>(
            `${DOMESTIC_CONFERENCE_URL}/GetDomesticMeetingList`,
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

        const item = res.data.result.domesticMeetingList.content.find((item) => item.no === Number(no));
        console.log('✅ [getDomesticMeetingDetail] 상세 데이터:', item);

        return item || null;
    },

    // 국내회의 수정
    updateDomesticMeeting: async (params: UpdateDomesticMeetingParams): Promise<any> => {
        console.log('📝 [updateDomesticMeeting] API 요청 시작');
        console.log('  - URL:', `${DOMESTIC_CONFERENCE_URL}/meetingInformation/InsertDomesticMeeting`);
        console.log('  - 파라미터:', params);

        const res = await axios.post(
            `${DOMESTIC_CONFERENCE_URL}/meetingInformation/InsertDomesticMeeting`,
            params,
            {
                headers: {
                    'Content-Type': 'application/json;charset=UTF-8',
                },
            }
        );

        console.log('✅ [updateDomesticMeeting] API 응답:', res.data);

        return res.data;
    },

    // 회의 안건 조회
    getMeetingAgenda: async (no: string | number): Promise<MeetingAgendaItem | null> => {
        console.log('📋 [getMeetingAgenda] API 요청 시작');
        console.log('  - URL:', `${INTER_DOMESTIC_CONFERENCE_URL}/interMeetingAgenda/GetMeetingAgenda`);
        console.log('  - no:', no);

        const res = await axios.get<{ status: number; result: MeetingAgendaItem }>(
            `${INTER_DOMESTIC_CONFERENCE_URL}/interMeetingAgenda/GetMeetingAgenda`,
            {
                params: { no },
            }
        );

        console.log('✅ [getMeetingAgenda] API 응답:', res.data);

        return res.data.result;
    },

    // 회의 안건 삽입
    insertMeetingAgenda: async (params: InsertMeetingAgendaParams): Promise<any> => {
        console.log('📝 [insertMeetingAgenda] API 요청 시작');
        console.log('  - URL:', `${INTER_DOMESTIC_CONFERENCE_URL}/interMeetingAgenda/InsertMeetingAgenda`);
        console.log('  - 파라미터:', params);

        const res = await axios.post(
            `${INTER_DOMESTIC_CONFERENCE_URL}/interMeetingAgenda/InsertMeetingAgenda`,
            params,
            {
                headers: {
                    'Content-Type': 'application/json;charset=UTF-8',
                },
            }
        );

        console.log('✅ [insertMeetingAgenda] API 응답:', res.data);

        return res.data;
    },

    // 회의 기고서 목록 조회
    getMeetingContributionList: async (params: MeetingContributionListParams): Promise<MeetingContributionListResponse['result']> => {
        const apiParams: any = {
            tbCbConfRef: params.tbCbConfRef,
            ctbType: params.ctbType || 'A',
            ctbGubun: params.ctbGubun || 'A',
            page: params.page ?? 0,
            size: params.size ?? 10,
        };

        if (params.sort) {
            apiParams.sort = params.sort;
        }

        console.log('📋 [getMeetingContributionList] API 요청 시작');
        console.log('  - URL:', `${DOMESTIC_CONFERENCE_URL}/DomesticContributionLetter/GetMeetingContributionList`);
        console.log('  - 파라미터:', apiParams);

        const res = await axios.get<MeetingContributionListResponse>(
            `${DOMESTIC_CONFERENCE_URL}/DomesticContributionLetter/GetMeetingContributionList`,
            {
                params: apiParams,
                paramsSerializer: {
                    indexes: null,
                },
            }
        );

        console.log('✅ [getMeetingContributionList] API 응답:', res.data);

        return res.data.result;
    },

    // 기고서 상세 조회
    getContributionDetails: async (no: string | number): Promise<any> => {
        console.log('📋 [getContributionDetails] API 요청 시작');
        console.log('  - URL:', `${DOMESTIC_CONFERENCE_URL}/DomesticContributionLetter/GetContributionDetails`);
        console.log('  - no:', no);

        const res = await axios.get<ContributionDetailResponse>(
            `${DOMESTIC_CONFERENCE_URL}/DomesticContributionLetter/GetContributionDetails`,
            {
                params: { no },
            }
        );

        console.log('✅ [getContributionDetails] API 응답:', res.data);

        return res.data.result;
    },

    // 회의 결과 목록 조회
    getMeetingResultList: async (no: string | number): Promise<any> => {
        console.log('📋 [getMeetingResultList] API 요청 시작');
        console.log('  - URL:', `${DOMESTIC_CONFERENCE_URL}/DomesticMeetingResults/GetMeetingResultList`);
        console.log('  - no:', no);

        const res = await axios.get<MeetingResultListResponse>(
            `${DOMESTIC_CONFERENCE_URL}/DomesticMeetingResults/GetMeetingResultList`,
            {
                params: { no },
            }
        );

        console.log('✅ [getMeetingResultList] API 응답:', res.data);

        return res.data.result;
    },

    // 기고서 삽입
    insertContribution: async (params: InsertContributionParams): Promise<any> => {
        console.log('📝 [insertContribution] API 요청 시작');
        console.log('  - URL:', `${DOMESTIC_CONFERENCE_URL}/DomesticContributionLetter/InsertContribution`);
        console.log('  - 파라미터:', params);

        const res = await axios.post(
            `${DOMESTIC_CONFERENCE_URL}/DomesticContributionLetter/InsertContribution`,
            null,
            {
                params,
            }
        );

        console.log('✅ [insertContribution] API 응답:', res.data);

        return res.data;
    },

    // 기고서 수정
    updateContribution: async (params: UpdateContributionParams): Promise<any> => {
        console.log('📝 [updateContribution] API 요청 시작');
        console.log('  - URL:', `${DOMESTIC_CONFERENCE_URL}/DomesticContributionLetter/UpdateContribution`);
        console.log('  - 파라미터:', params);

        const res = await axios.put(
            `${DOMESTIC_CONFERENCE_URL}/DomesticContributionLetter/UpdateContribution`,
            null,
            {
                params,
            }
        );

        console.log('✅ [updateContribution] API 응답:', res.data);

        return res.data;
    },

    // 기고서 삭제
    deleteContribution: async (params: DeleteContributionParams): Promise<any> => {
        console.log('🗑️ [deleteContribution] API 요청 시작');
        console.log('  - URL:', `${DOMESTIC_CONFERENCE_URL}/DomesticContributionLetter/DeleteContribution`);
        console.log('  - 파라미터:', params);

        const res = await axios.delete(
            `${DOMESTIC_CONFERENCE_URL}/DomesticContributionLetter/DeleteContribution`,
            {
                params,
            }
        );

        console.log('✅ [deleteContribution] API 응답:', res.data);

        return res.data;
    },

    // 회의 안건 수정
    updateMeetingAgenda: async (params: UpdateMeetingAgendaParams): Promise<any> => {
        console.log('📝 [updateMeetingAgenda] API 요청 시작');
        console.log('  - URL:', `${INTER_DOMESTIC_CONFERENCE_URL}/interMeetingAgenda/UpdateMeetingAgenda`);
        console.log('  - 파라미터:', params);

        const res = await axios.put(
            `${INTER_DOMESTIC_CONFERENCE_URL}/interMeetingAgenda/UpdateMeetingAgenda`,
            params,
            {
                headers: {
                    'Content-Type': 'application/json;charset=UTF-8',
                },
            }
        );

        console.log('✅ [updateMeetingAgenda] API 응답:', res.data);

        return res.data;
    },

    // 회의 안건 삭제
    deleteMeetingAgenda: async (params: DeleteMeetingAgendaParams): Promise<any> => {
        console.log('🗑️ [deleteMeetingAgenda] API 요청 시작');
        console.log('  - URL:', `${INTER_DOMESTIC_CONFERENCE_URL}/interMeetingAgenda/DeleteMeetingAgenda`);
        console.log('  - 파라미터:', params);

        const res = await axios.delete(
            `${INTER_DOMESTIC_CONFERENCE_URL}/interMeetingAgenda/DeleteMeetingAgenda`,
            {
                data: params,
                headers: {
                    'Content-Type': 'application/json;charset=UTF-8',
                },
            }
        );

        console.log('✅ [deleteMeetingAgenda] API 응답:', res.data);

        return res.data;
    },

    // 회의 결과 삭제
    deleteMeetingResult: async (params: DeleteMeetingResultParams): Promise<any> => {
        console.log('🗑️ [deleteMeetingResult] API 요청 시작');
        console.log('  - URL:', `${DOMESTIC_CONFERENCE_URL}/DomesticMeetingResults/DeleteMeetingResult`);
        console.log('  - 파라미터:', params);

        const res = await axios.post(
            `${DOMESTIC_CONFERENCE_URL}/DomesticMeetingResults/DeleteMeetingResult`,
            null,
            {
                params,
            }
        );

        console.log('✅ [deleteMeetingResult] API 응답:', res.data);

        return res.data;
    },
};

export default domesticConferenceApi;
