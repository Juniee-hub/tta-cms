import axiosInstanceISO from './axiosInstanceISO';
import axios from '@/lib/axios';

// API Response Type
export interface ApiResponse<T> {
    status: number;
    result: T;
}

// 기고서 타입 정의
export interface ContributionRegistrant {
    no?: number;
    tbCbConfRef?: number;
    tbExpCmtRef?: number;
    ctbType?: string;
    ctbGubun?: string;
    rgstId?: string;
    rgstName?: string;
    rgstContact?: string;
    rgstRepMail?: string;
    rgstSubEmail1?: string;
    rgstSend1At?: string;
    rgstSubEmail2?: string;
    rgstSend2At?: string;
    rgstSubEmail3?: string;
    rgstSend3At?: string;
    rgstSubEmail4?: string;
    rgstSend4At?: string;
    rgstDepartmentKor?: string;
    rgstDepartmentEng?: string;
    rgstJobPosition?: string;
}

// 기고서 목록 조회 응답 타입 (API 응답 형식에 맞춤)
export interface ContributionListItem {
    no: number;
    rgstId?: string;
    rgstName?: string;
    rgstContact?: string;
    rgstRepMail?: string;
    rgstDepartmentKor?: string;
    rgstJobPosition?: string;
    ctbOrder?: number;
    ctbNameKor?: string;
    submitDate?: string;
}

export interface ContributionLetter {
    no?: number;
    tbCbConfRef: number;
    tbExpCmtRef: number;
    ctbType: string;
    ctbGubun: string;
    ctbVali?: string;
    ctbNameKor: string;
    ctbNameEng: string;
    ctbOrder: number;
    submitDate: string;
    ctbField: string;
    ctbNature: string;
    fileId?: number;
    fileName?: string;
    groupId?: string;
    registrants?: ContributionRegistrant[];
}

export interface ContributionListResponse {
    contributionList: ContributionListItem[];
}

// 국제회의 기본정보 타입
export interface InternationalMeeting {
    no?: number;
    useAt: string;
    tbExpCmtRef: number;
    confName: string;
    confPeriodStart: string;
    confPeriodEnd: string;
    confType: string;
    confAreaRef?: string;
    confPlace?: string;
    cityName?: string;
    wgName?: string;
    ptcpCount?: number;
    ptcpPeriodStart?: string;
    ptcpPeriodEnd?: string;
}

export interface MeetingResultResponse {
    resultMsg: string;
}

/**
 * 기고서 API
 */

// 회의 기고서 목록 조회
export const getMeetingContributionList = async (
    tbCbConfRef: number,
    ctbType: string = 'A',
    ctbGubun: string = 'A'
): Promise<ApiResponse<ContributionListResponse>> => {
    const response = await axiosInstanceISO.get(
        '/interdomesticConference/interContributionLetter/GetMeetingContributionList',
        {
            params: { tbCbConfRef, ctbType, ctbGubun },
        }
    );
    return response.data;
};

// 기고서 상세조회
export const getContributionDetails = async (no: number): Promise<ApiResponse<ContributionLetter>> => {
    const response = await axiosInstanceISO.get(
        '/interdomesticConference/interContributionLetter/GetContributionDetails',
        {
            params: { no },
        }
    );
    return response.data;
};

// 기고서 삽입
export const insertContribution = async (data: ContributionLetter): Promise<ApiResponse<MeetingResultResponse>> => {
    const response = await axiosInstanceISO.post(
        '/interdomesticConference/interContributionLetter/InsertContribution',
        data,
        {
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        }
    );
    return response.data;
};

// 기고서 수정
export const updateContribution = async (data: ContributionLetter): Promise<ApiResponse<MeetingResultResponse>> => {
    const response = await axiosInstanceISO.put(
        '/interdomesticConference/interContributionLetter/UpdateContribution',
        data,
        {
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        }
    );
    return response.data;
};

// 기고서 삭제
export const deleteContribution = async (
    no: number,
    ctbType: string,
    ctbGubun: string
): Promise<ApiResponse<MeetingResultResponse>> => {
    const response = await axiosInstanceISO.delete(
        '/interdomesticConference/interContributionLetter/DeleteContribution',
        {
            data: {
                no,
                ctbType,
                ctbGubun,
            },
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        }
    );
    return response.data;
};

/**
 * 국제회의 기본정보 API
 */

// 국제회의 기본정보 등록
export const insertInternationalMeeting = async (
    data: InternationalMeeting
): Promise<ApiResponse<MeetingResultResponse>> => {
    // Next.js 프록시를 통해 호출 (/api/iso/:path* → http://211.253.241.175:8050/api/v1/ISO/cms/:path*)
    const response = await axios.post<ApiResponse<MeetingResultResponse>>(
        '/api/iso/interdomesticConference/interMeetingInformation/InsertInternationalMeeting',
        data,
        {
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        }
    );
    return response.data;
};

/**
 * 회의안건 API
 */

// 회의안건 파일 정보 (API 응답 형식에 맞춤)
export interface MeetingAgendaFile {
    fileId?: number;
    groupId?: string;
    originalName?: string;
    ext?: string;
    contentType?: string;
    fileSize?: number;
    downCnt?: number;
}

export interface MeetingAgenda {
    no?: number;
    fileId?: string;
}

export interface MeetingAgendaListResponse {
    agendaList: MeetingAgenda[];
}

// 회의안건 조회 (파일 정보 반환)
export const getMeetingAgenda = async (no: number): Promise<ApiResponse<MeetingAgendaFile>> => {
    const response = await axiosInstanceISO.get(
        '/interdomesticConference/interMeetingAgenda/GetMeetingAgenda',
        {
            params: { no },
        }
    );
    return response.data;
};

// 회의안건 삽입
export const insertMeetingAgenda = async (data: MeetingAgenda): Promise<ApiResponse<MeetingResultResponse>> => {
    const response = await axiosInstanceISO.post(
        '/interdomesticConference/interMeetingAgenda/InsertMeetingAgenda',
        data,
        {
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        }
    );
    return response.data;
};

// 회의안건 수정
export const updateMeetingAgenda = async (data: MeetingAgenda): Promise<ApiResponse<MeetingResultResponse>> => {
    const response = await axiosInstanceISO.put(
        '/interdomesticConference/interMeetingAgenda/UpdateMeetingAgenda',
        data,
        {
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        }
    );
    return response.data;
};

// 회의안건 삭제
export const deleteMeetingAgenda = async (no: number): Promise<ApiResponse<MeetingResultResponse>> => {
    const response = await axiosInstanceISO.delete(
        '/interdomesticConference/interMeetingAgenda/DeleteMeetingAgenda',
        {
            data: { no },
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        }
    );
    return response.data;
};

/**
 * 회의 결과 API
 */

export interface PageableSort {
    sorted: boolean;
    unsorted: boolean;
    empty: boolean;
}

export interface Pageable {
    sort: PageableSort;
    pageNumber: number;
    pageSize: number;
    offset: number;
    paged: boolean;
    unpaged: boolean;
}

export interface MeetingResultItem {
    no?: number;
    title?: string;
    fileInfo?: {
        fileName?: string;
        fileId?: number;
    };
}

export interface MeetingResultListPage {
    content: MeetingResultItem[];
    pageable: Pageable;
    last: boolean;
    totalElements: number;
    totalPages: number;
    sort: PageableSort;
    first: boolean;
    numberOfElements: number;
    size: number;
    number: number;
    empty: boolean;
}

export interface MeetingResultListResponse {
    interMeetingResultList: MeetingResultListPage;
}

export interface MeetingResultParams {
    no: number;
    page?: number;
    size?: number;
    sort?: string;
}

// 회의결과 데이터 타입
export interface MeetingResult {
    no?: number;
    tbCbConfRef: number;
    fileId?: string;
    title?: string;
}

// 국제회의 결과 목록 조회
export const getInterMeetingResultList = async (
    params: MeetingResultParams
): Promise<ApiResponse<MeetingResultListResponse>> => {
    const response = await axiosInstanceISO.get(
        '/interdomesticConference/interMeetingResults/GetInterMeetingResultList',
        {
            params: {
                no: params.no,
                page: params.page ?? 0,
                size: params.size ?? 10,
                sort: params.sort,
            },
        }
    );
    return response.data;
};

// 회의결과 삽입
export const insertMeetingResult = async (data: MeetingResult): Promise<ApiResponse<MeetingResultResponse>> => {
    const response = await axiosInstanceISO.post(
        '/interdomesticConference/interMeetingResults/InsertMeetingResult',
        data,
        {
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        }
    );
    return response.data;
};

// 회의결과 수정
export const updateMeetingResult = async (data: MeetingResult): Promise<ApiResponse<MeetingResultResponse>> => {
    const response = await axiosInstanceISO.put(
        '/interdomesticConference/interMeetingResults/UpdateMeetingResult',
        data,
        {
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        }
    );
    return response.data;
};

// 회의결과 삭제
export const deleteMeetingResult = async (no: number): Promise<ApiResponse<MeetingResultResponse>> => {
    const response = await axiosInstanceISO.delete(
        '/interdomesticConference/interMeetingResults/DeleteMeetingResult',
        {
            params: { no },
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
            },
        }
    );
    return response.data;
};

