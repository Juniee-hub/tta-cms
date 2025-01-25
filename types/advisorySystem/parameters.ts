export interface GetCompsRequestDTO {
    compName: null;
    compNum: null;
    name: null;
    username: null;
    notApproveFlag: null;
}

export interface DownloadExcelRequestDTO extends GetCompsRequestDTO {
    compList: [];
}

export interface GetCompIdRequestDTO {
    compId: number;
}

export interface UpdateCompStatusRequestDTO {
    compId: number;
    status: number;
    rejectReason: string;
}

export interface GetCompManagersRequestDTO {
    name: string | null;
    department: string | null;
}

export interface GetCompManagerRequestDTO {
    memberId: string | null;
}

export interface UpdateCompManagerStatusRequestDTO extends GetCompManagerRequestDTO {
    status: number;
    notes: string | null;
}

export interface DownloadExcelCompManagerRequestDTO extends GetCompManagersRequestDTO {
    memberIds: CompManagerMemberId[];
}

export interface CompManagerMemberId {
    memberId: string;
}

export interface GetExpertsRequestDTO {
    name: string | null;
    userId: string | null;
    cnsutAreas: string | null;
    currentWorkplace: string | null;
    notApproveFlag: string | null;
}

export interface GetExpertIdRequestDTO {
    expertId: string;
}

export interface GetAllMainCateRequestDTO {
    codeId: number | null;
}

export interface UpdateExpertStatusRequestDTO extends GetExpertIdRequestDTO {
    status: number;
    rejectReason: string;
}

export interface UpdateExpertAdditionalInfoRequestDTO extends GetExpertIdRequestDTO {
    publicFlag: number;
    type: number;
    cate: number;
    additionalInfo: string;
    recognizedExport: string;
    others: string;
}

export interface DownloadExcelExpertRequestDTO extends GetExpertsRequestDTO {
    expertList: [];
}