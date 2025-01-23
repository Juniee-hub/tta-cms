import { number } from "yup";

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

export interface CompManagers {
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