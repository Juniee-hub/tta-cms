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
