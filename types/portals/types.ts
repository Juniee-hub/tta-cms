import { UpdateStdScheduleDTO } from '../parameters';

export interface BannerContent {
    contentId: number;
    bannerId: number;
    contentName: string;
    contentOrder: number;
}

export interface BannerResponse {
    content: Banner[];
    pageable: Pageable;
    totalPages: number;
    totalElements: number;
    last: boolean;
    first: boolean;
    numberOfElements: number;
    sort: Sort;
    size: number;
    number: number;
    empty: boolean;
}

// Define the interface for a single Banner
export interface Banner {
    siteCodeId: number;
    type: string;
    bannerId: number;
    displayOrder: number;
    title: string;
    url: string;
    openType: string;
    activeFlag: string;
    bannerContents: BannerContent[];
    imageUrl: string;
}

export interface Pageable {
    sort: Sort;
    pageNumber: number;
    pageSize: number;
    offset: number;
    paged: boolean;
    unpaged: boolean;
}

export interface Sort {
    sorted: boolean;
    unsorted: boolean;
    empty: boolean;
}

export interface UserDetails {
    accountNonLocked: boolean;
    accountNonExpired: boolean;
    credentialsNonExpired: boolean;
    userRole: string;
    authorities: { authority: string }[];
    username: string;
    password: string;
    enabled: boolean;
}

export interface PopupInfoResponse {
    content: PopupInfo[];
    pageable: Pageable;
    totalPages: number;
    totalElements: number;
    last: boolean;
    first: boolean;
    numberOfElements: number;
    sort: Sort;
    size: number;
    number: number;
    empty: boolean;
}

export interface PopupInfo {
    popupId: number;
    title: string;
    displayOrder: number;
    startDate: string;
    endDate: string;
    activeFlag: string;
    createdDate: string;
    updatedDate: string;
    imageUrl: string;
}

export interface StdScheduleSite {
    showFlagId: string;
    displayOrder: number;
    siteCodeId: number;
    siteNameEng: string;
    showFlag: string;
}

export interface StdScheduleSiteResponse {
    showFlagId: number;
    siteCodeId: number;
    siteNameEng: string;
    showFlag: string; // "Y" or "N"
}

export interface UpdateStdScheduleSiteDTO {
    showFlagId: number;
    showFlag: string; // "Y" or "N"
}

export interface StdSchedulesResponse {
    content: StdSchedule[];
    pageable: Pageable;
    totalPages: number;
    totalElements: number;
    last: boolean;
    first: boolean;
    numberOfElements: number;
    size: number;
    number: number;
    empty: boolean;
}

export interface StdSchedule {
    stdScheduleId: number;
    siteCodeId: number;
    siteNameEng: string;
    title: string;
    startDate: string;
    endDate: string;
    potShowFlag: string;
}

export interface StdScheduleResponse {
    stdScheduleId: number;
    siteCodeId: number;
    siteNameEng: string;
    relatedOrg: string;
    title: string;
    potShowFlag: string;
    startDate: string; // ISO 8601 format
    endDate: string; // ISO 8601 format
    summary: string;
}
