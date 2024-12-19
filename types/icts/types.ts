export interface RoadmapsList {
    content: {
        masterId: number;
        masterCategory: number;
        masterCategoryNameKr: string;
        version: number;
        title: string;
        publishedDate: string;
        fileApi: string;
    }[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
}

export interface RoadmapsDetails {
    content: {
        detailId: number;
        ver: number;
        title: string;
        publishedDate: string;
        writer: string;
        downloadCount: number;
        fileDownloadApi: string;
        fileViewerApi: string;
    }[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
}

export interface Roadmap {
    masterId: number;
    version: string;
    publishedDate: string;
    imageName: string;
    mainCodeId: number;
    mainCodeNameKr: string;
    activeFlag: boolean;
}
