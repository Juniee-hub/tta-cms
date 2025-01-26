import { number } from "yup";

/// 회원관리 - 기업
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

export interface Comps {
    rowNum: number;
    compId: number;
    compName: string;
    compNum: number;
    cnsutCnt: number;
    status: number;
    statusNm: string;
    createdDate: null;
}

export interface GetCompsResponse {
    content: Comps[];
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

export interface CompLog {
    rowNum: number;
    compId: number;
    title: string;
    name: string;
    progressStatus: number;
    progressStatusNm: string;
    cnsutDate: string;
    cateList: CateList[];
}

export interface CateList {
    cnsutCateId: number;
    cateId: number;
    cateNm: string;
}

export interface GetCompLogResponse {
    content: CompLog[];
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

export interface GetCompAppResponse {
    compId: number;
    compName: string;
    ceoName: string;
    compNum: string;
    estbYear: number;
    employeeStatus: number;
    employeeStatusNm: string;
    service: string;
    url: string;
    zipCode: string;
    addr: string;
    addrDetail: string;
    name: string;
    department: string;
    position: string;
    phoneHead: string;
    phoneMid: string;
    phoneTail: string;
    memberId: string;
    mobileHead: string;
    mobileMid: string;
    mobileTail: string;
    email: string;
    salesAmount: number;
    salesAmountNm: string;
    fileName: string;
    filePath: string;
}

/// 회원관리 - 기업 담당자
export interface CompManagers {
    rowNum: number;
    memberId: string;
    name: string;
    department: string;
    status: number;
    statusNm: string;
    updatedDate: string;
}

export interface GetCompManagersResponse {
    content: CompManagers[];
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

export interface GetCompManagerResponse {
    compName: string;
    ceoName: string;
    compNum: string;
    estbYear: number;
    name: string;
    department: string;
    position: string;
    phoneHead: string;
    phoneMid: string;
    phoneTail: string;
    mobileHead: string;
    mobileMid: string;
    mobileTail: string;
    emailHead: string;
    emailTail: string;
    status: number;
    statusNm: string;
}

export interface GetChangeManagerResponse extends GetCompManagerResponse {
    changeStatus: number;
    changeStatusNm: string;
}


/// 회원관리 - 전문가
export interface GetExpertsResponse {
    content: Experts[];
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

export interface Experts {
    rowNum: number;
    name: string;
    username: string;
    position: string;
    currentWorkplace: string;
    mainCateNm: string;
    mainCateCd: string;
    mobileHead: string;
    mobileMid: string;
    mobileTail: string;
    emailHead: string;
    emailTail: string;
    approvalDate: string | null;
    publicFlag: string;
    typeNm: string | null;
    typeCd: number | null;
    cateNm: string | null;
    cateCd: number | null;
}

export interface ExpertLogCateList{
    cnsutCateId: number;
    cateId: number;
    cateNm: string;
}

export interface ExpertLog {
    rowNum: number;
    cnsutTitle: string;
    compName: string;
    statusNm: number;
    statusCd: string;
    cnsutDate: string;
    cateList: CateList[];
}

export interface GetExpertLogResponse {
    content: ExpertLog[];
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

export interface ExpertAppEduReqDTOList {
    typeNm: string;
    typeCd: number;
    schoolName: string;
    enrollmentDate: string;
    graduationDate: string;
}

export interface ExpertAppCareerReqDTOList {
    compName: string;
    hireDate: string;
    resignationDate: string;
}

export interface ExpertAppTechMainCateReqDTOList {
    codeId: number;
    expertMainCateId: number;
    mainCateId: number;
    mainCateNm: string;
    expertAppTechSubCateReqDTOList: ExpertAppTechSubCateReqDTOList[];
}

export interface ExpertAppTechSubCateReqDTOList {
    subCateId: number;
    expertMainCateId: number;
    subCateNm: string;
    etcNm: string;
}

export interface GetExpertAppResponse {
    expertId: string;
    phoneHead: string;
    phoneMid: string;
    phoneTail: string;
    mobileHead: string;
    mobileMid: string;
    mobileTail: string;
    currentWorkplace: string;
    position: string;
    majorField: string;
    cnsutAreas: string;
    createdDate: string;
    approvalDate: string | null;
    statusNm: string;
    statusCd: number;
    publicFlagNm: string;
    publicFlagCd: number;
    typeNm: string | null;
    typeCd: number | null;
    cateNm: string | null;
    cateCd: number | null;
    additionalInfo: string | null;
    recognizedExpert: null;
    others: null;
    expertAppEduReqDTOList: ExpertAppEduReqDTOList[];
    expertAppCareerReqDTOList: ExpertAppCareerReqDTOList[];
    expertAppTechMainCateReqDTOList: ExpertAppTechMainCateReqDTOList[];
    expertAppTechSubCateReqDTOList: ExpertAppTechSubCateReqDTOList[];
}


export interface GetAllMainCateResponse {
    codeId: number;
    mainCatenm: string;
    mainCateCd: number;
    subCateList: SubCateList[];
}

export interface SubCateList {
    subMainCateId: number;
    subCateCd: number;
    subCateNm: string;
}

/// 회원관리 - 관리자
export interface Admins {
    rowNum: number;
    adminId: string;
    name: string;
    department: string;
    mobileHead: string;
    mobileMid: string;
    mobileTail: string;
}

export interface GetAdminsResponse {
    content: Admins[];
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

/// 회원관리 - 개인정보 열람이력 목록 조회
export interface UserInfoAuditLogs {
    rowNum: number;
    taskType: string;
    purpose: string;
    taskUserIp: string;
    targetUserId: string;
    targetUserName: string;
    creatorId: string;
    creatorName: string;
    createdDate: string;
}

export interface GetUserInfoAuditLogsResponse {
    content: UserInfoAuditLogs[];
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

/// 자문관리-자문일정
export interface Schedules {
    rowNum: number;
    scheduleId: number;
    adminId: string;
    title: string;
    startDate: string;
    endDate: string;
    place: string;
}

export interface GetSchedulesResponse {
    content: Schedules[];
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

export interface SchedulesDetails {
    compNm: string;
    scheduleId: number;
    title: string;
    summary: string;
    startDate: string;
    endDate: string;
    startTime: string;
    endTime: string;
    place: string;
    progressStatus: number;
    progressStatusNm: string;
    launchFlag: any;
}

export interface CnstComps {
    rowNum: number;
    compId: number;
    compName: string;
}

export interface GetCnsutCompListResponse {
    content: CnstComps[];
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

export interface SelectCompCnsts {
    rowNum: number;
    cnsutId: number;
    applicationTitle: string;
}

export interface GetSelectCompCnstListResponse {
    content: SelectCompCnsts[];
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


