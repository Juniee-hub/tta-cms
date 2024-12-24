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

export interface GetContentCurrentResponse {
    contentType: number;
    contentTypeName: string;
    contentName: string;
    contentId: number;
    content: string;
    createdDate: string;
    creator: string;
}

export interface UpdateContentDTO {
    contentType: number;
    content: string; // Rich text content to update
}

export interface ContentCode {
    contentType: number;
    contentTypeName: string;
    displayOrder: number;
}

export interface ContentDetail {
    contentId: number; // Unique ID of the content
    contentType: number; // Type of the content
    contentTypeName: string; // Name of the content type
    contentName: string; // Name of the content
    content: string; // Detailed content body
    createdDate: string; // ISO 8601 format of creation date
    updatedDate: string; // ISO 8601 format of update date
    creator: string; // Creator's name
    updater: string; // Updater's name
}

export interface ContentVersion {
    contentType: number; // Content type ID
    contentTypeName: string; // Name of the content type
    contentId: number; // Unique ID of the content
    createdDate: string; // ISO 8601 format date of creation
    creator: string; // Name of the creator
}

export interface PrivacyPolicy {
    privacyPolicyId: number;
    siteCodeId: number;
    siteNameEng: string;
    displayOrder: number;
    title: string;
    createdDate: string; // ISO 8601 format
    updatedDate: string; // ISO 8601 format
}

export interface PrivacysResponse {
    content: PrivacyPolicy[];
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

export interface PrivacyResponse {
    privacyPolicyId: number;
    siteCodeId: number;
    siteNameEng: string;
    title: string;
    content: string; // Rich text content
    activeFlag: string; // "Y" or "N"
    displayOrder: number;
    createdDate: string; // ISO 8601 format
    updatedDate: string; // ISO 8601 format
    creator: string;
    updater: string;
}

export interface Publication {
    publicationId: number;
    mainSection: string;
    subSection: string;
    category: string;
    mainSectionId: number;
    subSectionId: number;
    categoryId: number;
    year: number;
    publishedDate: string; // ISO 8601 format
    title: string;
    writer: string;
    summary: string;
    files: number[]; // Array of file IDs
}

export interface PublicationsResponse {
    content: Publication[];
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

export interface Video {
    videoId: number;
    videoType: string;
    title: string;
    activeFlag: string; // "Y" or "N"
    url: string; // Video URL
}

export interface VideosResponse {
    content: Video[];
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

export interface VideoResponse {
    videoId: number;
    videoType: string;
    publishedDate: string; // ISO 8601 format
    title: string;
    activeFlag: string; // "Y" or "N"
    url: string; // Video URL
    createdDate: string; // ISO 8601 format
    updatedDate: string; // ISO 8601 format
    creator: string;
    updater: string;
}

export interface NoticeSiteShow {
    showFlagId: number;
    siteNameEng: string;
    siteCodeId: number;
    displayOrder: number;
    showFlag: string; // "Y" or "N"
}

export interface NoticeSiteShowResponse {
    showFlagId: number;
    siteNameEng: string;
    displayOrder: number;
    showFlag: string; // "Y" or "N"
}

export interface DeleteBoardResponse {
    success: boolean; // Example field indicating success
    message?: string; // Example optional message field
}

export interface Answer {
    boardId: number;
    answerId: number;
    answer: string;
}

export interface PublicationRequestDTO {
    mainSection: number;
    subSection: number;
    category: number;
    year: number;
    publishedDate: string; // ISO 8601 date string
    title: string;
    writer: string;
    department: string;
    summary: string;
}
