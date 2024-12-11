import { UpdateStdScheduleSiteDTO, UserDetails } from './portals/types';

export interface LoginRequest {
    loginId: string;
    password: string;
}

export interface PaginationRequest {
    page: number;
    size: number;
    sort: string[];
}

export interface ScheduleSearchRequest {
    siteName: string;
    searchDate: string;
}

export interface SearchRequest {
    type: string; // The type of search (e.g., "제목")
    keyword: string; // The search keyword (e.g., "흥미로운")
}

export interface BannerRequest {
    siteCodeId: number;
    type: string;
    searchType: string;
    keyword: string;
}

export interface BannerRequestDTO {
    siteCodeId: number;
    type: string;
    activeFlag: string; // "Y" or "N"
    title: string;
    url: string;
    displayOrder: number;
    contents: string[];
}

export interface PopupSearchRequest {
    siteCodeId: number;
    type: string; // e.g., "title"
    keyword: string; // The search keyword (e.g., "테스")
}

export interface PopupRequestDTO {
    displayOrder: number;
    title: string;
    startDate: string;
    endDate: string;
    notAgainFlag: string;
}
export interface PopupRequestEditDTO {
    popupId: number;
    displayOrder: number;
    title: string;
    startDate: string;
    endDate: string;
    notAgainFlag: string;
    activeFlag: string;
    deleteFileIds: number[];
}

export interface StdScheduleSiteRequest {
    showFlagId: number;
}

export interface UpdateStdScheduleSiteRequest {
    reqDTO: UpdateStdScheduleSiteDTO;
    userDetails: UserDetails;
}

export interface StdSchedulesRequest {
    siteCodeId: number;
    searchType: string; // e.g., "title"
    keyword: string;
}

export interface StdScheduleRequest {
    stdScheduleId: number;
}

export interface UpdateStdScheduleDTO {
    stdScheduleId: number;
    potShowFlag: string; // "Y" or "N"
}

export interface UpdateStdScheduleRequest {
    reqDTO: UpdateStdScheduleDTO;
    userDetails: UserDetails;
}
