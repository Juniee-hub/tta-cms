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
