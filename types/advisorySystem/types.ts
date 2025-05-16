import { number } from 'yup';

export interface PageableResponse {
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

/// 회원관리 - 기업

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

export interface GetCompsResponse extends PageableResponse {
    content: Comps[];
}
export interface GetCompUsersResponse {
    memberId: string;
    memberName: string;
    isManagerChangeFlag: 'Y' | 'N';
    isManager: 'Y' | 'N';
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

export interface GetCompLogResponse extends PageableResponse {
    content: CompLog[];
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
    statusCd: number;
    statusNm: string;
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

export interface GetCompManagersResponse extends PageableResponse {
    content: CompManagers[];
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
    activeStatus: number;
    activeStatusNm: string;
    changeStatus: number;
    changeStatusNm: string;
}

/// 회원관리 - 전문가
export interface GetExpertsResponse extends PageableResponse {
    content: Experts[];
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

export interface ExpertLogCateList {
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

export interface GetExpertLogResponse extends PageableResponse {
    content: ExpertLog[];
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
    majorProject: string;
    techTransferRecord: string;
    researchAchievements: string;
    additionalNotes: string;
    fileName: string | null;
    additionalFlagCd: 299 | 300;
}

export interface GetAllMainCateResponse {
    codeId: number;
    mainCateNm: string;
    mainCateCd: number;
    subCateList: SubCateList[];
}

export interface SubCateList {
    subMainCateCd: number;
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

export interface GetAdminsResponse extends PageableResponse {
    content: Admins[];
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

export interface GetUserInfoAuditLogsResponse extends PageableResponse {
    content: UserInfoAuditLogs[];
}

/// 자문관리-자문일정
export interface Schedules {
    rowNum: number;
    cnsutId: number;
    scheduleId: number;
    adminId: string;
    title: string;
    startDate: string;
    endDate: string;
    place: string;
    expertId: string;
    expertName: string;
    progressStatus: number;
    progressStatusNm: string;
    typeCd: number;
    typeNm: string;
    cnsutFee: number;
}

export interface GetSchedulesResponse extends PageableResponse {
    content: Schedules[];
}

export interface GetScheduleResponse {
    cnsutId: number;
    scheduleId: number;
    compId: number;
    compNm: string;
    applicationTitle: string;
    title: string;
    stdScheduleStart: string;
    startTime: string;
    endTime: string;
    lunchFlag: string;
    place: string;
    expertId: number;
    expertName: string;
    potShowFlag: string;
    progressStatus: number;
    progressStatusName: string;
    typeCd: number;
    typeNm: string;
    cnsutFee: number;
}

export interface SchedulesDetails extends PageableResponse {
    content: SchedulesDetail[];
}

export interface SchedulesDetail {
    compNm: string;
    cnsutId: number;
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

export interface GetCnsutCompListResponse extends PageableResponse {
    content: CnstComps[];
}

export interface SelectCompCnsts {
    rowNum: number;
    cnsutId: number;
    applicationTitle: string;
}

export interface GetSelectCompCnstListResponse extends PageableResponse {
    content: SelectCompCnsts[];
}

export interface CnsutApps {
    rowNum: number;
    cnsutId: number;
    compName: string;
    applicationTitle: string;
    createdDate: string;
    startDate: string;
    endDate: string;
    status: number;
    statusNm: string;
    progressStatus: number;
    progressStatusNm: string;
    scheduleCnt: number;
    cnsutCateResDTOList: CateList[];
    mainTechInfoList: MainTechInfoList[];
    rejctReason: null;
}

export interface MainTechInfoList {
    mainCateCd: number;
    subTechInfoList: SubTechInfoList[];
}

export interface SubTechInfoList {
    subCateCd: number;
}

export interface GetCnsutAppResponse extends PageableResponse {
    content: CnsutApps[];
}

export interface subCateList {
    subCodeId: number;
    cnsutSubCateId: number;
    mainSubCateId: number;
    subCateId: number;
    subCateNm: string;
    etcNm: string | null;
}

export interface mainCateList {
    mainCodeId: number;
    cnsutMainCateId: number;
    mainCateId: number;
    mainCateNm: string;
}

export interface TotalExperts extends PageableResponse {
    expertId: string;
    expertName: string;
    workPlace: string;
    mainCateList: mainCateList[];
    subCateList: subCateList[];
}

export interface GetTotalExpertsListResponse extends PageableResponse {
    content: TotalExperts[];
}

export interface RecognizedExperts extends PageableResponse {
    expertId: string;
    expertName: string;
    workPlace: string;
    mainCateList: mainCateList[];
    subCateList: subCateList[];
}

export interface GetExpertsListResponse extends PageableResponse {
    content: RecognizedExperts[];
}

export interface GetSchedulesStatisticsResponse {
    companies: number;
    completion: number;
    intensive: number;
    standard: number;
    shortTerm: number;
    etc: number;
}

/// 자문관리-신청자문관리

export interface CnsutTechMainCateReqDTOList {
    mainCateId: number;
    mainCateNm: string;
    cnsutTechSubCateReqDTOS: CnsutTechSubCateReqDTOS[];
}

export interface CnsutTechSubCateReqDTOS {
    subCateId: number;
    subCateNm: string;
    etcName: string | null;
}

export interface CnsutCateReqDTOList {
    cate: number;
    cateNm: string;
}

export interface GetCnsutAppDetailResponse {
    cnsutId: number;
    cnsutDocumentNumber: string;
    applicationTitle: string;
    desiredDateFirst: string;
    desiredDateSecond: string;
    expectedParticipantsCnt: number;
    applicationBackground: string;
    requestDetails: string;
    targetTechStd: string;
    ongoingGovProjects: string;
    type: number;
    typeNm: string;
    directInput: null;
    cnsutTechMainCateReqDTOList: CnsutTechMainCateReqDTOList[];
    cnsutCateReqDTOList: CnsutCateReqDTOList[];
    expertId: null;
    expertList: {
        expertId: string;
        expertNm: string;
    }[];
}

export interface GetCnsutCompDetailResponse {
    compName: string;
    estbYear: number;
    salesAmount: number;
    salesAmountNm: string;
    employeeStatus: number;
    employeeStatusNm: string;
    url: string;
    service: string;
    addr: string;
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
}

export interface GetAdminManagersResponse {
    memberId: string;
    name: string;
}

export interface GetCnsutMngResponse {
    managementId: number;
    cateId: number;
    cateName: string;
    adminNote: string;
    adminId: string;
    adminName: string;
    approvalDate: string;
    cnsutMngAttaFileList: {
        fileName: string;
        mgnFileId: number;
    }[];
}

export interface CnsutSchedules {
    rowNum: number;
    cnsutId: number;
    scheduleId: number;
    title: string;
    startDate: string;
    cnsutTime: string;
    place: string;
    expertId: string;
    expertName: string;
    progressStatus: number;
    progressStatusName: string;
}

export interface GetCnsutSchedulesResponse extends PageableResponse {
    content: CnsutSchedules[];
}

// 행사 일정 목록 조회
export interface GetEventsResponse extends PageableResponse{
    content: GetEvents[]
}

export interface GetEvents {
    rowNum: number,
    stdScheduleId: number,
    siteNameKr: string,
    title: string,
    startDate: string,
    endDate: string,
    potShowFlag: string,
}

export interface GetEventResponse {
    stdScheduleId: number,
    siteNameKr: string,
    relatedOrg: string | null,
    url: string,
    title: string,
    summary: string,
    potShowFlag: string,
    startDate: string,
    endDate: string,
}

/// 자문관리 - 자문결과관리
export interface GetCnsutResultRequestDTOResponse extends PageableResponse {
    content: CnsutResult[];
}

export interface CnsutResultCateList {
    cate: number;
    cateNm: string;
}

export interface CorpStatusList {
    status: number;
    corpStatusNm: string;
}

export interface ExpertStatusList {
    status: number;
    expertStatusNm: string;
}

export interface CnsutResult {
    rowNum: number;
    cnsutId: number;
    scheduleId: number;
    compId: number;
    compName: string;
    title: string;
    expertId: string;
    name: string;
    progressStatus: number;
    progressStatusNm: string;
    startDate: string;
    endDate: string;
    cateList: CnsutResultCateList[];
    corpStatusList: CorpStatusList[];
    expertStatusList: ExpertStatusList[];
}

export interface GetCnsutApplicationForm {
    cnsutId: number;
    cnsutDocumentNumber: string | null;
    applicationTitle: string;
    cateList: CnsutResultCateList[];
    cnsutTechMainCateReqDTOList: {
        codeId: number;
        mainCateId: number;
        mainCateNm: string;
        cnsutTechSubCateReqDTOS: {
            subCateId: number;
            subCateNm: string;
            etcName: string | null;
        }[];
    }[];
    desiredDateFirst: string;
    desiredDateSecond: string;
    expectedParticipantsCnt: number;
    applicationBackground: string;
    requestDetails: string;
    targetTechStd: string;
    ongoingGovProjects: string;
    expertList: {
        expertId: string;
        expertNm: string;
    }[];
    compName: string;
    estbYear: string;
    salesAmount: number;
    salesAmountNm: string;
    employeeStatus: number;
    employeeStatusNm: string;
    url: string | null;
    service: string;
    addr: string;
    addrDetail: string;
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
    fileName: string;
    filePath: string;
}

export interface CnsutExpertsResultResponse {
    cnsutId: number;
    scheduleId: number;
    currentWorkplace: string;
    position: string;
    expertId: string;
    name: string;
    address: string;
    addressDetail: string;
    phoneHead: string;
    phoneMid: string;
    phoneTail: string;
    mobileHead: string;
    mobileMid: string;
    mobileTail: string;
    emailHead: string | null;
    emailTail: string | null;
    title: string;
    cateList: {
        cate: number;
        cateNm: string;
    }[];
    cnsutTechMainCateReqDTOList: {
        codeId: number;
        mainCateId: number;
        mainCateNm: string;
        cnsutTechSubCateReqDTOS: {
            subCateId: number;
            subCateNm: string;
            etcName: string | null;
        }[];
    }[];
    type: number | null;
    typeNm: string | null;
    scheduleInfoList: {
        startDate: string;
        endDate: string;
        place: string;
    }[];
    compName: string;
    mainIssue: string;
    content: string;
    expertFileList: {
        expertRsltFileId: number;
        type: number;
        typeNm: string;
        fileName: string;
    }[];
    etcRslt: string | null;
    cnsutFee: string;
    expertRsltId: number;
    status: string;
}

export interface GetCnsutChangeManagerResponse extends PageableResponse {
    content: {
        name: string;
        memberId: string;
        updatedDate: string;
    }[];
}

export interface GetCnsutsAppStatisticsResponse {
    totals: number;
    intensive: number;
    standard: number;
    shortTerm: number;
    etc: number;
}

export interface GetRegionStatisticsResponse {
    seoul: number;
    busan: number;
    daegu: number;
    incheon: number;
    gwangju: number;
    daejeon: number;
    ulsan: number;
    sejong: number;
    gyeonggi: number;
    gangwon: number;
    chungbuk: number;
    chungnam: number;
    jeonbuk: number;
    jeonnam: number;
    gyeongbuk: number;
    gyeongnam: number;
    jeju: number;
    total: number;
}

// 자문관리-중단자문관리
export interface InterruptionCnsuts {
    rowNum: number;
    cnsutId: number;
    compName: string;
    title: string;
    createdDate: string;
    beforeProgressStatus: string | null;
    beforeProgressStatusNm: string | null;
    expertId: string | null;
    expertNm: string | null;
    cnsutCateList: {
        cate: number;
        cateNm: string;
    }[];
    restoreFlag: 'Y' | 'N';
}

export interface GetInterruptionCnsutResponse extends PageableResponse {
    content: InterruptionCnsuts[];
}

export interface GetInterruptionCnsutDetailResponse {
    cnsutId: number;
    cnsutDocumentNumber: string | null;
    applicationTitle: string;
    cateList: {
        cate: number;
        cateNm: string;
    }[];
    cnsutTechMainCateReqDTOList: {
        codeId: number;
        mainCateId: number;
        mainCateNm: string;
        cnsutTechSubCateReqDTOS: {
            subCateId: number;
            subCateNm: string;
            etcName: string | null;
        }[];
    }[];
    desiredDateFirst: string;
    desiredDateSecond: string;
    expectedParticipantsCnt: number;
    applicationBackground: string;
    requestDetails: string;
    targetTechStd: string;
    ongoingGovProjects: string;
    expertSelectionList: {
        expertSelectionId: number;
        typeCd: number;
        typeNm: string;
        directInput: string | null;
        selectExpertId: string | null;
        selectExpertNm: string | null;
    }[];
    interruptReason: string;
}

// 자문관리-기술분류관리
export interface TechCates {
    rowNum: number;
    codeId: number;
    codeNameKr: string;
    startDate: string;
    endDate: string;
    activeFlag: string;
}

export interface GetTechCatesResponse extends PageableResponse {
    content: TechCates[];
}

export interface GetTechCateDetailResponse {
    codeNameKr: string;
    startDate: string;
    endDate: string;
    activeFlag: string;
}

export interface MainCates {
    rowNum: number;
    techCateCodeId: number;
    techCateTitle: string;
    startDate: string;
    endDate: string;
    codeId: number;
    codeNameKr: string;
    activeFlag: string;
    displayOrder: number;
}

export interface GetMainCatesResponse extends PageableResponse {
    content: MainCates[];
}

export interface GetMainCateDetailResponse {
    codeId: string;
    codeNameKr: string;
    activeFlag: string;
}

export interface SubCates {
    rowNum: number;
    mainCateCodeId: number;
    mainCateTitle: string;
    codeId: number;
    codeNameKr: string;
    activeFlag: string;
    displayOrder: number;
}

export interface GetsubCatesResponse extends PageableResponse {
    content: SubCates[];
}

export interface GetSubCateDetailResponse {
    codeId: string;
    codeNameKr: string;
    activeFlag: string;
}

// 자문관리-설문관리
export interface Surveys {
    rowNum: number;
    surveyId: number;
    title: string;
    postingStartDate: string;
    postingEndDate: string;
    activeFlag: string;
}

export interface GetSurveysResponse extends PageableResponse {
    content: Surveys[];
}

export interface GetSurveyResponse {
    surveyId: number;
    title: string;
    postingStartDate: string;
    postingEndDate: string;
    activeFlag: string;
}

export interface SurveyItems {
    rowNum: number;
    surveyItemId: number;
    itemQuestion: string;
    respTypeCd: number;
    respTypeNm: string;
    optionCount: number;
    duplicateRespFlag: string;
    activeFlag: string;
    displayOrder: number;
}

export interface GetSurveyItemsResponse extends PageableResponse {
    content: SurveyItems[];
}

export interface GetSurveyItemResponse {
    surveyItemId: number;
    respType: number;
    respTypeNm: string;
    activeFlag: string;
    duplicateRespFlag: string;
    itemQuestion: string;
    surveyId: number;
    surveyItemOptionList: {
        optionId: number;
        surveyItemId: number;
        num: number;
        content: string;
        activeFlag: string;
        inputFlag: string;
    }[];
}

//정보관리 - ICT 표준자문
export interface GetContentsResponse {
    rowNum: number;
    cateId: number;
    cateNm: string;
}

export interface GetContentResponse {
    cateId: number;
    cateNm: string;
    content: string;
    updatedDate: string;
    updater: string;
}

// 정보관리 - 통계조회
export interface GetCnsutUserStatisticsResponse {
    date: string;
    compMemberCnt: number;
    expertMemberCnt: number;
    totalMemberCnt: number;
}

export interface GetCnsutVisitStatisticsResponse {
    visitDate: string;
    totalVisits: number;
    avgDailyVisits: number;
}

export interface GetCnsutMenuStatisticsResponse {
    parentMenuNm: string;
    menuNm: string;
    date: string;
    totalAccessCnt: number;
    avgDailyAccess: number;
}

// 정보관리 - 자문사례관리
export interface CaseManagement extends PageableResponse {
    caseId: number;
    displayOrder: number;
    compName: string;
    cates: CaseManagementCateList[];
    title: string;
    content: string;
    fileName: string;
    filePath: string;
}

export interface CaseManagementCateList {
    cate: number;
    cateNm: string;
}

export interface GetCaseManagementResponse extends PageableResponse {
    content: CaseManagement[];
}

export interface GetCaseResponse {
    caseId: number;
    compName: string;
    title: string;
    cnsutYear: number;
    content: string;
    fileName: string;
    filePath: string;
    updatedDate: string;
    cates: CaseManagementCateList[];
}

// 정보관리 - 공지사항
export interface GetNoticesResponse extends PageableResponse {
    content: Notices[];
}

export interface Notices {
    rowNum: number;
    boardId: number;
    title: string;
    creator: string;
    updater: string;
    createdDate: string;
    updatedDate: string;
    potShowFlag: string;
    pinnedFlag: 'Y' | 'N';
}

export interface GetNoticeResponse {
    boardId: number;
    title: string;
    content: string;
    creator: string;
    updater: string;
    createdDate: string;
    updatedDate: string;
    fileInfoResDTOs: File[];
    potShowFlag: string;
    pinnedFlag: 'Y' | 'N';
}

// 정보관리 - 자료실
export interface GetDataRoomResponse extends PageableResponse {
    content: DataRoom[];
}

export interface GetDataRoomDetailResponse {
    boardId: number;
    mainCate: number;
    mainCateName: string;
    subCate: number;
    subCateName: string;
    title: string;
    content: string;
    publishedDate: string | null;
    files: File[];
    imageInfos: File[];
    // files: {
    //     fileId: number;
    //     fileName: string;
    // }[];
    // imageInfos: {
    //     imageApi: string;
    //     imageName: string;
    // }[];
}

export interface DataRoom {
    siteCodeId: number;
    siteCodeIdName: string;
    boardType: number;
    boardTypeName: string;
    mainCate: number;
    mainCateName: string;
    subCate: number;
    subCateName: string;
    boardId: number;
    title: string;
    content: string;
    publishedDate: string | null;
    files: {
        fileId: number;
        fileName: string;
    }[];
    viewCount: number;
}

export interface GetRepositoryLinkResponse {
    boardId: number;
    siteCodeId: number;
    siteCodeIdName: string;
    boardType: number;
    boardTypeName: string;
    mainCate: number;
    mainCateName: string;
    url: string;
}

export type GetCodeInfosResponse = {
    codeId: number;
    codeNameKr: string;
}[];

// 정보관리 - 팝업창 관리
export interface GetPopupWindowResponse extends PageableResponse {
    content: PopupWindow[];
}

export interface PopupWindow {
    popupId: number;
    siteCodeId: number;
    siteCodeIdName: string;
    title: string;
    startDate: string;
    endDate: string;
    url: string;
    activeFlag: string;
}

export interface GetPopupWindowDetailResponse {
    popupId: number;
    siteCodeId: number;
    siteCodeIdName: string;
    title: string;
    url: string;
    positionX: number;
    positionY: number;
    sizeWidth: number;
    sizeHeight: number;
    startDate: string;
    endDate: string;
    notAgainFlag: string;
    activeFlag: string;
    content: string;
    imageInfoList: {
        imageApi: string;
        imageName: string;
    }[];
}

// 정보관리 - 서브배너 관리
export interface GetBannersResponse extends PageableResponse {
    content: Banners[];
}

export interface Banners {
    bannerId: number;
    title: string;
    url: string;
    activeFlag: string;
    displayOrder: number;
}

export interface GetBannerResponse {
    bannerId: number;
    siteCodeId: number;
    siteCodeIdName: string;
    title: string;
    url: string;
    activeFlag: string;
    displayOrder: number;
    imageInfoList: {
        imageApi: string;
        imageName: string;
    }[];
}

// 상담/메일관리 - 메일발송
export interface Members {
    memberId: string;
    name: string;
    email: string;
    createdDate: string;
}

export interface GetMembersResponse extends PageableResponse {
    content: Members[];
}

export interface MailTemplate {
    mailTemplateId: number;
    title: string;
    content: string;
}

export interface GetMailTemplatesResponse extends PageableResponse {
    content: MailTemplate[];
}

export interface GetAdminInfoResponse {
    email: string;
    name: string;
}

// 상담/메일관리 - 수신거부 관리
export interface GetUnsubscribeMembersResponse extends PageableResponse {
    content: UnsubscribeMembers[];
}

export interface UnsubscribeMembers {
    name: string;
    memberId: string;
    memberType: string;
    email: string;
    unsubscribeDate: string | null;
}

// 상담/메일관리 - 자동발송메일내역
export interface GetAutoSendingMailsResponse extends PageableResponse {
    content: AutoSendingMails[];
}

export interface AutoSendingMails {
    rowNum: number;
    mailId: number;
    receiverId: number;
    statusNm: string;
    statusCd: number;
    sender: string;
    receiver: string;
    title: string;
    sendDate: string;
}

export interface GetAutoSendingMailResponse {
    receiverId: number;
    sender: string;
    receiver: string;
    title: string;
    statusNm: string;
    statusCd: number;
    mailFileInfoList: {
        mailFileId: number;
        mailId: number;
        fileName: string;
    }[];
}

export interface GetFAQsResponse extends PageableResponse {
    content: FAQs[];
}

export interface FAQs {
    rowNum: number;
    boardId: number;
    title: string;
    viewCount: number;
    createdDate: string;
    content?: string;
}

export interface GetFAQResponse {
    boardId: number;
    title: string;
    content: string;
    createdDate: string;
    updatedDate: string;
    creator: string;
    updater: string;
}

export interface GetQnAsResponse extends PageableResponse {
    content: QnAs[];
}

export interface QnAs {
    rowNum: number;
    boardId: number;
    processStatus: number;
    processStatusName: string;
    qnaType: number;
    qnaTypeName: string;
    title: string;
    creator: string;
    creatorName: string;
    createdDate: string;
}

export interface GetQnAResponse {
    boardId: number;
    typeCd: number;
    typeNm: string;
    title: string;
    content: string;
    creator: string;
    createdDate: string;
    answerList: {
        answerId: number;
        answer: string;
    }[];
    files: [];
    // files: {
    //     fileId: number;
    //     fileName: string;
    // }[];
}

export interface GetCnsutsStatisticsResponse {
    year: number;
    month: number;
    cnsutCount: number;
    corpRsltCount: number;
    expertRsltCount: number;
}

export interface GetSurveysStatisticsResponse {
    surveyStatistics: {
        surveyItemId: number;
        itemQuestion: string;
        type: string;
        totalItemResponses: number;
        statisticDetails: {
            optionId: number;
            optionResNumber: number;
            content: string;
            responsesCount: number;
            responsePercentage: number;
        }[];
    }[];
    surveyTextResponses: {
        itemQuestion: string;
        content: string;
        optionId: number;
        optionResNumber: number;
        surveyTextDetails: {
            textRes: string;
        }[];
    }[];
}

export interface GetStatisticsMenusResponse {
    menuId: number;
    menuNm: string;
}

// 콘텐츠 관리 - 메뉴 관리
export interface GetMenusResponse {
    cmsMenuList: Menus[];
    userMenuList: Menus[];
}

export interface Menus {
    menuId: number;
    upMenuId: number;
    menuName: string;
    accessAuthedFlag: string;
    displayOrder: number;
    activeFlag: string;
    menuUrl: string | null;
    contentFlag: string;
    content: string | null;
}

// 콘텐츠 관리 - 메인관리
export interface GetMainManagersResponse extends PageableResponse {
    content: GetMainManagerContent[];
}

export interface GetMainManagerContent {
    rowNum: number;
    bannerId: number;
    title: string;
    typeNm: string;
    typeCd: number;
    displayOrder: number;
    activeFlag: string;
    createdDate: string;
}

export interface GetMainManagerResponse {
    bannerId: number;
    title: string;
    type: number;
    typeName: string;
    subType: string | null;
    subTypeName: string | null;
    displayOrder: number;
    activeFlag: string;
    mainBannerFileInfos: {
        fileId: number;
        fileName: string;
    }[];
    thumbImage: {
        imageId: number;
        imageName: string;
    } | null
}

export interface GetPoliciesResponse extends PageableResponse {
    content: PoliciesContent[];
}

export interface PoliciesContent {
    rowNum: number;
    policyId: number;
    title: string;
    type: number;
    activeFlag: string;
    displayOrder: number;
    startDate: string;
    endDate: string;
}

export interface GetPolicyResponse {
    policyId: number;
    title: string;
    content: string;
    type: string;
    activeFlag: string;
    displayOrder: number;
    startDate: string;
    endDate: string;
}

export interface GetCodesResponse {
    codeId: number;
    upCodeId: number;
    codeName: string;
    displayOrder: number;
    activeFlag: string;
    codeLevel: number;
}
