export interface Roadmaps {
    masterId: number;
    masterCategory: number;
    masterCategoryNameKr: string;
    version: number;
    title: string;
    publishedDate: string;
    fileApi: string;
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

export interface DeleteResponse {
    success: boolean; // Example field indicating success
    message?: string; // Example optional message field
}

export interface Utilizationmaps {
    masterId: number;
    version: number;
    title: string;
    publishedDate: string;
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
