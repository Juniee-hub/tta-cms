// import { UpdateStdScheduleDTO } from '../parameters';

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

export interface postBannerResponse {
    bannerId: number;
    siteCodeId: number;
    // type: string;
    activeFlag: string;
    title: string;
    openType: string;
    url: string;
    displayOrder: number;
    createdDate: string;
    updatedDate: string;
    bannerContents: BannerContent[];
    imageUrl: string;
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
    createdDate: string;
    updatedDate: string;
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
    url: string;
}

export interface PopupGetInfo {
    popupId: number;
    siteCodeId: number;
    displayOrder: number;
    title: string;
    startDate: string;
    endDate: string;
    notAgainFlag: string;
    activeFlag: string;
    createdDate: string;
    updatedDate: string;
    creator: string;
    creatorNm: string;
    updater: string;
    updaterNm: string;
    imageUrl: string;
    url: string;
}

export interface StdScheduleSite {
    showFlagId: string;
    displayOrder: number;
    siteCodeId: number;
    siteNameEng: string;
    siteNameKr: string;
    showFlag: string;
}

export interface StdScheduleSiteResponse {
    showFlagId: number;
    siteCodeId: number;
    siteNameEng: string;
    siteNameKr: string;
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
    siteNameKr: string;
    relatedOrg: string;
    title: string;
    potShowFlag: string;
    url: string;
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

export interface GetContentsRequest {
    contentType: number;
    page: number;
    size: number;
}

export interface GetContent {
    contentId: number;
    contentName: string;
    contentType: number;
    contentTypeName: string;
    createdDate: string;
    creator: string;
    creatorNm: string;
    rowNum: number;
    updatedDate: string;
    updater: string;
    updaterNm: string;
}

export interface GetContentsResponse {
    content: GetContent[];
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

export interface PublicationFile {
    fileId: number;
    fileName: string;
}

export interface Publication {
    rowNum?: number;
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
    files: []; // Array of file IDs
    htmlDirPath: string;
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
    files: []; // Array of file IDs
}

export interface GetPublicationStatsResponse {
    x: string[];
    y: number[];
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

export interface VideoTypesResponse {
    videoTypeId: number;
    videoTypeNm: string;
    rowNum: number;
}

export interface PublicationCategory {
    categoryId: number;
    categoryNm: string;
    displayOrder: number;
}

// export interface NoticeSiteShow {
//     showFlagId: number;
//     siteNameEng: string;
//     siteNameKr: string;
//     siteCodeId: number;
//     displayOrder: number;
//     showFlag: string; // "Y" or "N"
// }

// export interface NoticeSiteShowResponse {
//     showFlagId: number;
//     siteNameEng: string;
//     siteNameKr: string;
//     displayOrder: number;
//     showFlag: string; // "Y" or "N"
// }

export interface BoardSiteShow {
    rowNum: number;
    showFlagId: number;
    siteNameEng: string;
    siteNameKr: string;
    siteCodeId: number;
    displayOrder: number;
    showFlag: string; // "Y" or "N"
}

export interface BoardSiteShowResponse {
    showFlagId: number;
    siteNameEng: string;
    siteNameKr: string;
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
    pinnedFlag: string;
    htmlDirPath: string;
}

export interface PublicationUpdateRequestDTO {
    publicationId: number;
    category: number;
    year: number;
    publishedDate: string;
    title: string;
    writer: string;
    department: string;
    summary: string;
    deleteFileIds: number[];
    pinnedFlag: string;
    htmlDirPath: string;
}

export interface PublicationDeleteRequestDTO {
    publicationId: number;
}

export interface GetPublicationStatsRequest {
    mainSectionId: number;
    subSectionId: number;
    usage: string;
    startDate: string;
    endDate: string;
}

export interface UserInfo {
    rowNum: number;
    loginId: string; // User's login ID
    name: string; // User's name
    company: string; // Company name
    department: string; // Department name
    position: string; // User's position
    activeFlag: string; // Active status
    createdDate: string; // Date the user was created
    lastLoginDate: string; // Date of the last login
}

export interface UserInfoDetail {
    loginId: string;
    username: string;
    email?: string;
    industry?: string;
    bizCategory?: string;
    telephoneHead?: string;
    telephoneMid?: string;
    telephoneTail?: string;
    company: string;
    department?: string | undefined;
    position?: string | undefined;
}

export interface GetUserInfosResponse {
    content: UserInfo[]; // List of user information
    pageable: Pageable; // Pagination details
    totalElements: number; // Total number of elements
    totalPages: number; // Total number of pages
    last: boolean; // Whether it's the last page
    numberOfElements: number; // Number of elements in the current page
    first: boolean; // Whether it's the first page
    size: number; // Size of the page
    number: number; // Current page number
    empty: boolean; // Whether the content is empty
}

export interface GetUserNotTTAStaffInfosResponse {
    content: UserInfo[]; // List of user information
    pageable: Pageable; // Pagination details
    totalElements: number; // Total number of elements
    totalPages: number; // Total number of pages
    last: boolean; // Whether it's the last page
    numberOfElements: number; // Number of elements in the current page
    first: boolean; // Whether it's the first page
    size: number; // Size of the page
    number: number; // Current page number
    empty: boolean; // Whether the content is empty
}

export interface UserNotTTAStaffInfo {
    rowNum: number;
    loginId: string; // User's login ID
    name: string; // User's name
}

export interface MaskedUserInfo {
    loginId: string;
    username: string;
    company: string;
}

export interface GetStaffInfosResponse {
    content: StaffInfo[];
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

export interface StaffInfo {
    rowNum: number;
    loginId: string;
    name: string;
    department: string;
    position: string;
}

export interface GetBoardResponse {
    boardId: number;
    siteNameEng: string;
    boardType: number;
    title: string;
    content: string;
    faqClass: string;
    processStatus: number;
    faqClassName: string;
    processStatusName: string;
    secretFlag: string;
    potShowFlag: string;
    pinnedFlag: string;
    createdDate: string;
    updatedDate: string;
    creator: string;
    updaterName: string;
    files: [];
    fileId: number;
    fileName: string;
    imageFiles: [];
}

export interface GetBoardsResponse {
    content: GetBoardsItem[];
    totalElements: number;
    totalPages: number;
    pageable: {
        pageNumber: number;
        pageSize: number;
    };
}

export interface GetBoardsItem {
    rowNum?: number;
    boardId: number;
    title: string;
    viewCount: number;
    faqClass: string;
    processStatus: string;
    secretFlag: string;
    potShowFlag: string;
    createdDate: string;
    fileId: number;
    creator: string;
}

export interface GetIpsResponse {
    content: GetIpsItem[];
    totalElements: number;
    totalPages: number;
    pageable: {
        pageNumber: number;
        pageSize: number;
    };
}

export interface GetIpsItem {
    ipId: number;
    name: string;
    ipAddr: string;
    permitFlag: string;
    createdDate: string;
}

export interface GetIpResponse {
    ipId: number;
    name: string;
    ipAddr: string;
    permitFlag: string;
}

export interface AuditLog {
    rowNum: number;
    auditLogId: number;
    siteCodeId: number;
    siteCodeNameKr: string;
    targetUser: string;
    targetUserName: string;
    creator: string;
    creatorName: string;
    taskType: string;
    purpose: string;
    taskUserIp: string;
    createdDate: string; // Date as string
}

export interface UserInfoAuditLogResponse {
    content: AuditLog[];
    pageable: Pageable;
    totalPages: number;
    totalElements: number;
    last: boolean;
    first: boolean;
    numberOfElements: number;
    sort: {
        unsorted: boolean;
        sorted: boolean;
        empty: boolean;
    };
    number: number;
    size: number;
    empty: boolean;
}

export interface MasterInfo {
    loginId: string;
    name: string;
}

export interface AuthInfo {
    authId: number;
    authName: string;
    createdDate: string; // ISO date string
    updatedDate: string; // ISO date string
}

export interface AuthInfoResponse {
    content: AuthInfo[];
    pageable: Pageable;
    totalPages: number;
    totalElements: number;
    last: boolean;
    first: boolean;
    numberOfElements: number;
    sort: {
        unsorted: boolean;
        sorted: boolean;
        empty: boolean;
    };
    number: number;
    size: number;
    empty: boolean;
}

export interface GetAuthResponse {
    authId: number;
    authName: string;
    // cmsAuthMenuIds: number[];
    cmsAuthMenus: CMSMenuItem[];
}

export interface GetAllAuthMenusResponse {
    menuId: number;
    upMenuId: number | null;
    menuName: string;
    menuUrl: string | null;
    displayOrder: number;
    hasContentFlag: string;
    outFlag: string;
}

export interface UpdateAuthRequest {
    authId: number;
    authName: string;
    addedCmsMenuIds: number[];
    deletedCmsMenuIds: number[];
}

export interface MenuItem {
    cmsMenuId: number;
    cmsMenuNmKr: string;
    activeFlag: string;
    displayOrder: number;
    upMenuId: number | null;
    subMenus: MenuItem[];
}

export type GetMenusResponse = CMSMenuItem[];

export interface CMSMenuItem {
    menuId: number;
    upMenuId: number | null;
    upMenuName: string | null;
    menuName: string;
    menuUrl: string;
    displayOrder: number;
    hasContentFlag: string;
    outFlag: string;
}

export interface CMSMenuAuthItem {
    upMenuId: number;
    upMenuName: string | null;
    menuId: number;
    menuName: string;
    displayOrder: number;
    activeFlag: string;
    accessAuthedFlag: string;
    hasContentFlag: string;
    menuUrl: string | null;
}

export interface UserMenuAuthItem {
    upMenuId: number;
    upMenuName: string | null;
    menuId: number;
    menuName: string;
    displayOrder: number;
    activeFlag: string;
    accessAuthedFlag: string;
    hasContentFlag: string;
    menuUrl: string | null;
}

export interface GetMenuDetailsResponse {
    cmsMenuId: number;
    cmsMenuNmKr: string;
    cmsMenuNmEng: string;
    activeFlag: string;
    displayOrder: number;
    upMenuId: number | null;
    createdDate: string;
    updatedDate: string;
    creator: string;
    updater: string;
}

export type ManagerAuthResponse = {
    content: ManagersAuth[];
    pageable: Pageable;
    totalPages: number;
    totalElements: number;
    last: boolean;
    first: boolean;
    numberOfElements: number;
    size: number;
};

export interface ManagersAuth {
    rowNum: number;
    loginId: string;
    name: string;
    department: string;
    auths: ManagerAuth[];
}

export type ManagerAuth = {
    authId: number;
    authName: string;
};

export interface MenuAuth {
    cmsMenuId: number;
    cmsMenuNmKr: string;
    activeFlag: string;
    displayOrder: number;
    upMenuId: number | null;
    subMenus: MenuAuth[];
}

export interface GetMenuAuthResponse {
    status: number;
    result: MenuAuth[];
}

export interface CreateMenuAuthRequest {
    menuNameKr: string;
    activeFlag: string;
    upMenuId: number;
    accessAuthedFlag: string;
    menuUrl: string | null;
    content: string | null;
    TB_EXP_CMT_REF?: string;
}

export interface UpdateMenuAuthRequest {
    menuId: number;
    menuNameKr: string;
    activeFlag: string;
    accessAuthedFlag: string;
    menuUrl: string | null;
    content: string | null;
}

export interface UpdateMenuDisplayOrderAuthRequest {
    menuId: number;
    displayOrder: number;
}

export interface GetMenuContentRequest {
    menuId: number;
}

export interface DeleteMenuAuthRequest {
    menuId: number;
}

export interface GetVisitorStatsResponse {
    x: string[];
    y: number[];
}

export interface GetOsStatsResponse {
    os: string;
    totalCount: number;
}

export interface GetBrowserStatsResponse {
    browser: string;
    totalCount: number;
}

export interface GetSystemStatusResponse {
    cpu: {
        total: number;
        usage: number;
        unit: string;
    };
    memory: {
        total: number;
        usage: number;
        unit: string;
    };
    disk: {
        total: number;
        usage: number;
        unit: string;
    };
}

export interface GetLoginLogsResponse {
    content: LoginLog[];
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

export interface LoginLog {
    rowNum: number;
    logId: number;
    loginId: string;
    name: string;
    loginDate: string;
    logoutDate: string | null;
}

export interface GetSystemErrorLogsResponse {
    content: SystemErrorLog[];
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

export interface SystemErrorLog {
    rowNum: number;
    errorId: number;
    className: string;
    reason: string;
    createdDate: string;
}

export interface GetSystemErrorLogResponse {
    errorId: number;
    className: string;
    reason: string;
    createdDate: string;
    stackTrace: string;
}

export interface Codes {
    codeId: number;
    upCodeId: number;
    codeLevel: number;
    codeName: string;
    activeFlag: string;
    displayOrder: number;
}

export interface Code {
    upCodeId: number;
    upCodeName: string;
    codeId: number;
    codeLevel: number;
    displayOrder: number;
    activeFlag: string;
    codeName: string;
}
