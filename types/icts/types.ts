export interface Roadmaps {
    masterId: number;
    masterCategory: number;
    masterCategoryNameKr: string;
    version: number;
    title: string;
    publishedDate: string;
    fileApi: string;
    activeFlag: string;
}

export interface Roadmap {
    masterId: number;
    version: number;
    publishedDate: string;
    imageName: string | null;
    mainCodeId: number;
    mainCodeNameKr: string;
    activeFlag: string;
}

export interface RoadmapsResponse {
    content: Roadmaps[];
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

export type CodeIdResponse = {
    codeId: number;
    codeKrName: string;
}[];

export type CodeIdFusionResponse = {
    codeId: number;
    codeNameKR: string;
}[];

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

export interface RoadmapsDetails {
    detailId: number;
    version: number;
    title: string;
    publishedDate: string;
    writer: string;
    downloadCount: number;
    fileDownloadApi: string;
    fileViewerApi: string;
    fileName: string;
}

export interface RoadmapsDetailsResponse {
    content: RoadmapsDetails[];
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

export interface RoadmapsDetailResponse {
    detailId: number;
    version: number;
    publishedDate: string;
    title: string;
    subCodeId: number;
    subCodeNameKr: string;
    writer: string;
    department: string;
    fileName: string;
}

export interface DeleteResponse {
    success: boolean; // Example field indicating success
    message?: string; // Example optional message field
}

export interface Utilizationmaps {
    masterId: number;
    version: number;
    title: string;
    publishedDate: string;
    activeFlag: string;
}

export interface UtilizationmapsResponse {
    content: Utilizationmaps[];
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

export interface UtilizationmapResponse {
    masterId: number;
    version: number;
    publishedDate: string;
    title: string;
    mainCodeId: number;
    mainCodeNameKr: string;
    activeFlag: string;
}

export interface UtilizationmapsDetailsResponse {
    content: UtilizationmapsDetails[];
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

export interface UtilizationmapsDetails {
    detailId: number;
    version: number;
    title: string;
    publishedDate: string;
    writer: string;
    downloadCount: number;
    fileDownloadApi: string;
    fileViewerApi: string;
    fileName: string;
}

export interface UtilizationmapDetailResponse {
    detailId: number;
    version: number;
    publishedDate: string;
    title: string;
    subCodeId: number;
    subCodeNameKr: string;
    writer: string;
    department: string;
    fileName: string | null;
    fileViewerApi: string;
    fileDownloadApi: string;
}

export interface GetStandardStructureDataDashboardResponse {
    acceptedYear: number;
    techDivName: string;
    count: number;
}

export interface GetStandardVariationTrendResponse {
    acceptedYear: number;
    techDivName: string;
    count: number;
}

export interface DataModelsResponse {
    modelId: number;
    techDivId: number;
    techDivName: string | '';
    fileName: string;
    csvUpdatedDate: string;
    iconName: string;
    iconPath: string;
    filePath: string;
    displayOrder: number;
    updatedDate: string;
    color: string;
    activeFlag: string;
}

export type ModelDropDownResponse = {
    modelId: number;
    techDivName: string;
}[];

export type LevelDropDownResponse = {
    levelId: number;
    lv: number;
    name: string;
    displayOrder: number;
}[];

export interface ClassificationLevelsResponse {
    modelId: number;
    upLevelId: number | null;
    levelId: number;
    lv: number;
    name: string;
    displayOrder: number;
    isClassification: 'Y' | 'N';
}

export type LevelEntrysResponse = {
    entryId: number;
    levelId: number;
    categoryName: string;
    stdOrg: string;
    stdOrg1: string;
    stdOrg2: string;
    stdOrg3: string;
    stdNum: string;
    stdName: string;
    stdDesc: string;
    url: string;
    acceptedYear: string;
    fusionService: number;
    displayOrder: number;
}[];

export interface UpdateDatasResponse {
    entryId: number;
    stdOrg: string;
    stdOrg1: string;
    stdOrg2: string;
    stdOrg3: string;
    stdNum: string;
    stdName: string;
    categoryName: string;
    stdDesc: string;
    categoryId: number;
    url: string;
    acceptedYear: string;
    fusionService: number;
    displayOrder: number;
    levelList: number[];
}

export interface GetAiNavigatorResponse {
    currList: GetAiNavigatorCurrentList[];
    updatedList: GetAiNavigatorUpdatedList[];
}

export interface GetAiNavigatorUpdatedList {
    rowNum: number;
    stdOrg: string;
    stdNum: string;
    stdName: string;
    stdDesc: string;
    url: string;
    acceptedYear: string;
    flag: string;
}

export interface GetAiNavigatorCurrentList {
    rowNum: number;
    levelInfos: GetAiNavigatorCurrentLevelInfo[];
    stdOrg: string;
    stdNum: string;
    stdName: string;
    stdDesc: string;
    url: string;
    acceptedYear: string;
    fusionService: string;
}

export interface GetAiNavigatorCurrentLevelInfo {
    levelId: number;
    lv: number;
    name: string;
    flag: string;
}

export type GetViewModelsResponse = {
    codeId: number;
    name: string;
    flag: string;
}[];

export interface DeleteEntryResponse {
    success: boolean;
    message?: string;
}

export interface CreateEntryResponse {
    success: boolean;
    message?: string;
}

export interface KeywordLinksResponse {
    content: KeywordLinkItem[];
    totalElements: number;
    totalPages: number;
    pageable: {
        pageNumber: number;
        pageSize: number;
    };
}

/** 
 export interface KeywordLinkItem {
     keywordLinkId: number;
     subCodeId: number;
     subCodeNm: string;
     techFieldId: number;
     techFieldNm: string;
     version: number;
     targetTechName: string;
     targetTechStartPage: number | null;
     targetTechEndPage: number | null;
     focusedStdItems: {
         focusedStdItemId: number;
         itemName: string;
         startPage: number;
         endPage: number;
     }[];
     levelId: number | null;
     levelIdNm: string | null;
     levelId1: number | null;
     levelId1Nm: string | null;
     levelId2: number | null;
     levelId2Nm: string | null;
     levelId3: number | null;
     levelId3Nm: string | null;
     levelId4: number | null;
     levelId4Nm: string | null;
     levelId5: number | null;
     levelId5Nm: string | null;
     levelId6: number | null;
     levelId6Nm: string | null;
     levelId7: number | null;
     levelId7Nm: string | null;
     ictDetailId: number | null;
     ictDetailTitle: string;
     itemName: string | null;
     ictChildId: number | null;
     levels: any[]; // 구체적인 타입을 알 수 있다면 여기에 수정하세요.
 }

*/

// export interface KeywordLinkResponse {
//     title: string;
//     codeName: string;
//     detailId: number;
// }

export interface KeywordLinkItem {
    rowNum: number;
    keywordLinkId: number;
    subCodeId: number;
    subCodeNm: string;
    techFieldId: number;
    techFieldNm: string;
    levelId: number | null;
    levelIdNm: string | null;
    levelId1: number | null;
    levelId1Nm: string | null;
    levelId2: number | null;
    levelId2Nm: string | null;
    levelId3: number | null;
    levelId3Nm: string | null;
    levelId4: number | null;
    levelId4Nm: string | null;
    levelId5: number | null;
    levelId5Nm: string | null;
    levelId6: number | null;
    levelId6Nm: string | null;
    levelId7: number | null;
    levelId7Nm: string | null;
    version: number;
    ictDetailId: number | null;
    ictDetailTitle: string;
    targetTechName: string;
    targetTechStartPage: number | null;
    targetTechEndPage: number | null;
    focusedStdItems: {
        focusedStdItemId: number;
        itemName: string;
        startPage: number;
        endPage: number;
    }[];
}

export interface IctPlanVersionsResponse {
    ictPlanMasterId: number;
    version: number;
}

export type IctPlanDetailResponse = {
    detailId: number;
    title: string;
    subCodeNm: string;
}[];

export interface UpdateKeywordLinkResponse {
    success: boolean;
    message?: string;
}

export interface FusionServiceResponse {
    fusionService: number;
    fusionServiceName: string;
    techInfos: FusionServiceTechInfo[];
}

export interface FusionServiceTechInfo {
    techDivName: string;
    count: string;
}

export interface FusionServiceEntryResponse {
    entryId: number;
    techDivId: number;
    techDivIdName: string;
    stdOrg: string;
    stdOrg1: string;
    stdOrg2: string;
    stdOrg3: string;
    stdNum: string;
    stdName: string;
    stdDesc: string;
    fusionService: number;
    fusionServiceName: string;
}

export interface DeleteKeywordLinkResponse {
    success: boolean;
    message?: string;
}

export interface UpdateDataLevelsResponse {
    entryId: number;
    stdOrg: string;
    stdOrg1: string;
    stdOrg2: string;
    stdOrg3: string;
    stdNum: string;
    stdName: string;
    categoryName: string;
    stdDesc: string;
    categoryId: number;
    url: string;
    acceptedYear: string;
    fusionService: number;
    displayOrder: number;
    levelList: number[];
}

export interface SurveysResponse {
    content: SurveysItem[];
    totalElements: number;
    totalPages: number;
    pageable: {
        pageNumber: number;
        pageSize: number;
    };
}

export interface SurveysItem {
    rowNum: number;
    surveyId: number;
    category: number;
    categoryName: string;
    activeFlag: string;
    surveyName: string;
    createdDate: string;
    guideText: string | null;
}

export interface GetSurveyResponse {
    surveyId: number;
    categoryName: string;
    surveyName: string;
    createdDate: string;
    activeFlag: string;
    guideText: string;
}

export type SurveyCategory = {
    codeId: number;
    codeKrName: string;
}[];

export type SurveyQuestionOptions = {
    codeId: number;
    codeKrName: string;
}[];

export interface SurveyDetail {
    surveyId: number;
    updatableFlag: string;
    questions: SurveyDetailOptions[];
}

export interface SurveyDetailOptions {
    questionId: number;
    questionNum: number;
    type: number;
    content: string;
    options: OptionDetail[] | null;
    etcYn: string | null;
    requiredYn: string | null;
    multiYn: string | null;
    satisfactionLv: number | null;
    deletableFlag: string;
}

export interface OptionDetail {
    optionId: number | null;
    optionNum: number;
    content: string;
}

interface RecordItem {
    stdNum: string;
    stdName: string;
    updatedDate: string;
    type: string;
    validFlag: string;
    iprFileApiPath: string;
    stdFileApiPath: string;
}

interface TtaInfoDTO {
    stdNum: string;
    updatedDate: string;
    totalPage: number;
    stdNameKr: string;
    stdNameEng: string;
    stdDescKr: string;
    stdDescEng: string;
    ipr: string;
    iprFile: string;
    records: RecordItem[];
}
export interface GetPopularityEntryResponse {
    entryId: number;
    stdOrg: string;
    stdNum: string;
    stdName: string;
    stdDesc: string;
    url: string | null;
    acceptedYear: number;
    keywords: KeywordInfo[];
    ttaInfoDTO: TtaInfo | null;
    studyInfoDTO: StudyInfo[];
}


export interface StandardEntry {
    entryId: number;
    stdOrg: string;
    stdNum: string;
    stdName: string;
    stdDesc: string;
    url: string | null;
    acceptedYear: number;
    keywords: KeywordInfo[];
    ttaInfoDTO: TtaInfo | null;
    studyInfoDTO: StudyInfo[];
  }
  
  export interface KeywordInfo {
    ictDetailId: number;
    subName: string;
    version: number;
    targetTechName: string;
    startPage: number | null;
    endPage: number | null;
    focusedItemName: string;
    focusedStartPage: number;
    focusedEndPage: number;
  }
  
  export interface TtaRecord {
    stdNum: string;
    stdName: string;
    updatedDate: string;
    type: string;
    validFlag: string;
    iprFileApiPath: string;
    stdFileApiPath: string;
  }
  
  export interface TtaInfo {
    stdNum: string;
    updatedDate: string;
    totalPage: number;
    stdNameKr: string;
    stdNameEng: string;
    stdDescKr: string;
    stdDescEng: string;
    ipr: string;
    iprFile: string;
    records: TtaRecord[];
  }
  export interface StudyInfo {
    bgprjnm: string;
    sbjtnm: string;
    tstart: string;
    aprvldt: string;
    stdgrp: string;
    stdopat: string;
    stdFileApiPath: string;
    iprFileApiPath: string;
  }

export interface UserActivity {
    label: string;
    count: string;
}

export interface DataReport {
    label: string;
    count: string;
}

export interface VisitorAffiliation {
    affiliation: string;
    count: number;
}

export interface Purpose {
    purpose: string;
    count: number;
}

export interface PopularityEntrys {
    entryId: number;
    stdNum: string;
    stdName: string;
    count: number;
}

export interface Codes {
    codeId: number;
    upCodeId: number;
    upCodeName: string;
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
