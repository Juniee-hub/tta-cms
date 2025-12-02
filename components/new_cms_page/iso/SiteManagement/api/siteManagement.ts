import axios from '@/lib/axios';

// CORS 문제 해결을 위해 Next.js 프록시 사용
const API_ROOT = `/api/iso`;
const SITE_MANAGEMENT_URL = `${API_ROOT}/siteManagement`;

// 페이지 정보
export interface Pageable {
    sort: {
        sorted: boolean;
        unsorted: boolean;
        empty: boolean;
    };
    pageNumber: number;
    pageSize: number;
    offset: number;
    paged: boolean;
    unpaged: boolean;
}

// ============ 컨텐츠 (Carousel Text / Banner) ============

// 컨텐츠 목록 조회 파라미터
export interface GetContentListParams {
    siteCodeId: string | number; // 사이트 구분 (10: ISO)
    title?: string; // 검색할 배너 제목
    type?: string; // 검색할 배너 종류 (banner/carousel)
    startDate?: string; // 등록일 검색 - 시작일 (yyyy-MM-dd HH:mm:ss)
    endDate?: string; // 등록일 검색 - 종료일 (yyyy-MM-dd HH:mm:ss)
    page?: number;
    size?: number;
    sort?: string[];
    screenType?: string; // CMS
}

// 컨텐츠 아이템
export interface ContentItem {
    createdDate?: string;
    updatedDate?: string;
    rowNum?: number;
    bannerId?: number;
    type?: string; // banner/carousel
    title?: string;
    openType?: string; // NEW TAB 등
    url?: string;
    activeFlag?: string; // Y/N
    displayOrder?: number;
    bannerContentList?: Array<{
        createdDate?: string;
        updatedDate?: string;
        contentId?: number;
        contentName?: string;
        contentOrder?: number;
    }>;
    imageInfoList?: Array<{
        imageApi?: string;
        imageName?: string;
    }>;
    [key: string]: any;
}

// 컨텐츠 목록 응답
export interface GetContentListResponse {
    status: number;
    result: {
        bannerList: {
            content: ContentItem[];
            pageable: Pageable;
            last: boolean;
            totalElements: number;
            totalPages: number;
            sort: any;
            first: boolean;
            numberOfElements: number;
            size: number;
            number: number;
            empty: boolean;
        };
    };
}

// 컨텐츠 상세 조회 파라미터
export interface GetContentDetailsParams {
    bannerId: string | number;
    screenType: string; // CMS
}

// ============ 팝업 ============

// 팝업 목록 조회 파라미터
export interface GetPopupListParams {
    siteCodeId: string | number; // 사이트 구분 (10: ISO)
    title?: string; // 검색할 팝업 제목
    startDate?: string; // 게시기간 - 시작일 검색 (yyyy-MM-dd HH:mm:ss)
    endDate?: string; // 게시기간 - 종료일 검색 (yyyy-MM-dd HH:mm:ss)
    activeFlag?: string; // 사용여부 (Y/N)
    url?: string; // 검색할 링크 URL
    page?: number;
    size?: number;
}

// 팝업 아이템
export interface PopupItem {
    popupId?: number;
    siteCodeId?: number;
    title?: string;
    url?: string;
    positionX?: number;
    positionY?: number;
    sizeWidth?: number;
    sizeHeight?: number;
    startDate?: string;
    endDate?: string;
    notAgainFlag?: string; // Y/N
    activeFlag?: string; // Y/N
    displayOrder?: number;
    content?: string;
    imageInfoList?: Array<{
        imageApi?: string;
        imageName?: string;
    }>;
    [key: string]: any;
}

// 팝업 목록 응답
export interface GetPopupListResponse {
    status: number;
    result: {
        popupList: {
            content: PopupItem[];
            pageable: Pageable;
            last: boolean;
            totalElements: number;
            totalPages: number;
            sort: any;
            first: boolean;
            numberOfElements: number;
            size: number;
            number: number;
            empty: boolean;
        };
    };
}

// 팝업 상세 조회 파라미터
export interface GetPopupDetailsParams {
    popupId: string | number;
    screenType: string; // CMS
}

// 팝업 상세 응답
export interface PopupDetail {
    siteCodeId?: number;
    displayOrder?: number;
    title?: string;
    url?: string;
    positionX?: number;
    positionY?: number;
    sizeWidth?: number;
    sizeHeight?: number;
    startDate?: string;
    endDate?: string;
    notAgainFlag?: string;
    activeFlag?: string;
    content?: string;
    imageInfoList?: Array<{
        imageApi?: string;
        imageName?: string;
    }>;
}

// 팝업 삭제 파라미터
export interface DeletePopupParams {
    popupId: string | number;
}

// 컨텐츠 삽입 파라미터 (캐러셀/배너)
export interface InsertContentParams {
    siteCodeId: string | number; // required
    type: string; // required (banner/carousel)
    title: string; // required
    openType?: string; // NEW TAB 등
    url: string; // required
    activeFlag: string; // required (Y/N)
    displayOrder: number; // required
    bannerContentList?: string[]; // 배너 컨텐츠 목록
    file?: File | Blob; // required
    [key: string]: any;
}

// 컨텐츠 수정 파라미터
export interface UpdateContentParams {
    bannerId: string | number; // required
    title: string; // required
    openType?: string;
    url: string; // required
    activeFlag: string; // required
    displayOrder: number; // required
    bannerContentList?: any[]; // array[object]
    deleteContentIds?: number[]; // array[integer]
    file?: File | Blob;
    [key: string]: any;
}

// 컨텐츠 삭제 파라미터
export interface DeleteContentParams {
    bannerId: string | number;
}

// 팝업 삽입 파라미터
export interface InsertPopupParams {
    siteCodeId: string | number;
    displayOrder?: number;
    title?: string;
    url?: string;
    positionX?: number;
    positionY?: number;
    sizeWidth?: number;
    sizeHeight?: number;
    startDate?: string;
    endDate?: string;
    notAgainFlag?: string; // Y/N
    activeFlag?: string; // Y/N
    content?: string;
    [key: string]: any;
}

// 팝업 수정 파라미터
export interface UpdatePopupParams {
    popupId: string | number;
    siteCodeId?: string | number;
    displayOrder?: number;
    title?: string;
    url?: string;
    positionX?: number;
    positionY?: number;
    sizeWidth?: number;
    sizeHeight?: number;
    startDate?: string;
    endDate?: string;
    notAgainFlag?: string;
    activeFlag?: string;
    content?: string;
    [key: string]: any;
}

export const siteManagementApi = {
    // ============ 컨텐츠 (Carousel Text / Banner) API ============

    // 컨텐츠 목록 조회
    getContentList: async (params: GetContentListParams): Promise<GetContentListResponse['result']> => {
        const apiParams: any = {
            siteCodeId: params.siteCodeId,
            page: params.page ?? 0,
            size: params.size ?? 10,
            screenType: params.screenType || 'CMS',
        };

        if (params.title) apiParams.title = params.title;
        if (params.type) apiParams.type = params.type;
        if (params.startDate) apiParams.startDate = params.startDate;
        if (params.endDate) apiParams.endDate = params.endDate;
        if (params.sort) apiParams.sort = params.sort;

        console.log('📋 [getContentList] API 요청 시작');
        console.log('  - URL:', `${SITE_MANAGEMENT_URL}/GetContentList`);
        console.log('  - 파라미터:', apiParams);

        const res = await axios.get<GetContentListResponse>(
            `${SITE_MANAGEMENT_URL}/GetContentList`,
            {
                params: apiParams,
                paramsSerializer: {
                    indexes: null,
                },
            }
        );

        console.log('✅ [getContentList] API 응답:', res.data);

        return res.data.result;
    },

    // 컨텐츠 상세 조회
    getContentDetails: async (params: GetContentDetailsParams): Promise<any> => {
        console.log('📋 [getContentDetails] API 요청 시작');
        console.log('  - URL:', `${SITE_MANAGEMENT_URL}/getContentDetails`);
        console.log('  - 파라미터:', params);

        const res = await axios.get(
            `${SITE_MANAGEMENT_URL}/getContentDetails`,
            {
                params,
            }
        );

        console.log('✅ [getContentDetails] API 응답:', res.data);

        return res.data.result;
    },

    // 컨텐츠 삽입
    insertContent: async (params: InsertContentParams): Promise<any> => {
        console.log('📝 [insertContent] API 요청 시작');
        console.log('  - URL:', `${SITE_MANAGEMENT_URL}/InsertContent`);
        console.log('  - 파라미터:', params);

        // FormData 생성
        const formData = new FormData();

        // 필수 필드
        formData.append('siteCodeId', String(params.siteCodeId));
        formData.append('type', params.type);
        formData.append('title', params.title);
        formData.append('url', params.url);
        formData.append('activeFlag', params.activeFlag);
        formData.append('displayOrder', String(params.displayOrder));

        // 선택적 필드
        if (params.openType) {
            formData.append('openType', params.openType);
        }
        if (params.bannerContentList && params.bannerContentList.length > 0) {
            // 문자열 배열인 경우 각각 append (이미지 파일명 배열)
            params.bannerContentList.forEach((fileName) => {
                formData.append('bannerContentList', String(fileName));
            });
        }
        if (params.file) {
            formData.append('file', params.file);
        }

        const res = await axios.post(
            `${SITE_MANAGEMENT_URL}/InsertContent`,
            formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            }
        );

        console.log('✅ [insertContent] API 응답:', res.data);

        return res.data;
    },

    // 컨텐츠 수정
    updateContent: async (params: UpdateContentParams): Promise<any> => {
        console.log('📝 [updateContent] API 요청 시작');
        console.log('  - URL:', `${SITE_MANAGEMENT_URL}/UpdateContent`);
        console.log('  - 파라미터:', params);

        // FormData 생성
        const formData = new FormData();

        // 필수 필드
        formData.append('bannerId', String(params.bannerId));
        formData.append('title', params.title);
        formData.append('url', params.url);
        formData.append('activeFlag', params.activeFlag);
        formData.append('displayOrder', String(params.displayOrder));

        // 선택적 필드
        if (params.openType) {
            formData.append('openType', params.openType);
        }
        if (params.bannerContentList && params.bannerContentList.length > 0) {
            // 문자열 배열인 경우 각각 append (이미지 파일명 배열)
            params.bannerContentList.forEach((fileName) => {
                formData.append('bannerContentList', String(fileName));
            });
        }
        if (params.deleteContentIds && params.deleteContentIds.length > 0) {
            params.deleteContentIds.forEach((id) => {
                formData.append('deleteContentIds', String(id));
            });
        }
        if (params.file) {
            formData.append('file', params.file);
        }

        const res = await axios.put(
            `${SITE_MANAGEMENT_URL}/UpdateContent`,
            formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            }
        );

        console.log('✅ [updateContent] API 응답:', res.data);

        return res.data;
    },

    // 컨텐츠 삭제
    deleteContent: async (params: DeleteContentParams): Promise<any> => {
        console.log('🗑️ [deleteContent] API 요청 시작');
        console.log('  - URL:', `${SITE_MANAGEMENT_URL}/DeleteContent`);
        console.log('  - 파라미터:', params);

        const res = await axios.delete(
            `${SITE_MANAGEMENT_URL}/DeleteContent`,
            {
                params,
            }
        );

        console.log('✅ [deleteContent] API 응답:', res.data);

        return res.data;
    },

    // ============ 팝업 API ============

    // 팝업 목록 조회
    getPopupList: async (params: GetPopupListParams): Promise<GetPopupListResponse['result']> => {
        const apiParams: any = {
            siteCodeId: params.siteCodeId,
            page: params.page ?? 0,
            size: params.size ?? 10,
        };

        if (params.title) apiParams.title = params.title;
        if (params.startDate) apiParams.startDate = params.startDate;
        if (params.endDate) apiParams.endDate = params.endDate;
        if (params.activeFlag) apiParams.activeFlag = params.activeFlag;
        if (params.url) apiParams.url = params.url;

        console.log('📋 [getPopupList] API 요청 시작');
        console.log('  - URL:', `${SITE_MANAGEMENT_URL}/GetPopupList`);
        console.log('  - 파라미터:', apiParams);

        const res = await axios.get<GetPopupListResponse>(
            `${SITE_MANAGEMENT_URL}/GetPopupList`,
            {
                params: apiParams,
            }
        );

        console.log('✅ [getPopupList] API 응답:', res.data);

        return res.data.result;
    },

    // 팝업 상세 조회
    getPopupDetails: async (params: GetPopupDetailsParams): Promise<PopupDetail> => {
        console.log('📋 [getPopupDetails] API 요청 시작');
        console.log('  - URL:', `${SITE_MANAGEMENT_URL}/GetPopupDetails`);
        console.log('  - 파라미터:', params);

        const res = await axios.get(
            `${SITE_MANAGEMENT_URL}/GetPopupDetails`,
            {
                params,
            }
        );

        console.log('✅ [getPopupDetails] API 응답:', res.data);

        return res.data.result;
    },

    // 팝업 삽입
    insertPopup: async (params: InsertPopupParams): Promise<any> => {
        console.log('📝 [insertPopup] API 요청 시작');
        console.log('  - URL:', `${SITE_MANAGEMENT_URL}/InsertPopup`);
        console.log('  - 파라미터:', params);

        // FormData 생성
        const formData = new FormData();

        // 필수 필드
        formData.append('siteCodeId', String(params.siteCodeId));

        // 선택적 필드
        if (params.displayOrder !== undefined && params.displayOrder !== null) {
            formData.append('displayOrder', String(params.displayOrder));
        }
        if (params.title) {
            formData.append('title', params.title);
        }
        if (params.url) {
            formData.append('url', params.url);
        }
        if (params.positionX !== undefined && params.positionX !== null) {
            formData.append('positionX', String(params.positionX));
        }
        if (params.positionY !== undefined && params.positionY !== null) {
            formData.append('positionY', String(params.positionY));
        }
        if (params.sizeWidth !== undefined && params.sizeWidth !== null) {
            formData.append('sizeWidth', String(params.sizeWidth));
        }
        if (params.sizeHeight !== undefined && params.sizeHeight !== null) {
            formData.append('sizeHeight', String(params.sizeHeight));
        }
        if (params.startDate) {
            // 날짜 형식 변환: LocalDateTime 형식 (yyyy-MM-ddTHH:mm:ss)
            // .000Z 또는 Z를 제거하여 서버가 기대하는 형식으로 변환
            const formattedStartDate = String(params.startDate).replace(/\.\d{3}Z$/, '').replace(/Z$/, '');
            formData.append('startDate', formattedStartDate);
        }
        if (params.endDate) {
            // 날짜 형식 변환: LocalDateTime 형식 (yyyy-MM-ddTHH:mm:ss)
            // .000Z 또는 Z를 제거하여 서버가 기대하는 형식으로 변환
            const formattedEndDate = String(params.endDate).replace(/\.\d{3}Z$/, '').replace(/Z$/, '');
            formData.append('endDate', formattedEndDate);
        }
        if (params.notAgainFlag) {
            formData.append('notAgainFlag', params.notAgainFlag);
        }
        if (params.activeFlag) {
            formData.append('activeFlag', params.activeFlag);
        }
        if (params.content) {
            formData.append('content', params.content);
        }
        // files 필드 처리 (파일이 있는 경우)
        if (params.files) {
            if (Array.isArray(params.files)) {
                params.files.forEach((file) => {
                    if (file instanceof File || file instanceof Blob) {
                        formData.append('files', file);
                    } else {
                        formData.append('files', String(file));
                    }
                });
            } else if (params.files instanceof File || params.files instanceof Blob) {
                formData.append('files', params.files);
            } else {
                formData.append('files', String(params.files));
            }
        }

        const res = await axios.post(
            `${SITE_MANAGEMENT_URL}/InsertPopup`,
            formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            }
        );

        console.log('✅ [insertPopup] API 응답:', res.data);

        return res.data;
    },

    // 팝업 수정
    updatePopup: async (params: UpdatePopupParams): Promise<any> => {
        console.log('📝 [updatePopup] API 요청 시작');
        console.log('  - URL:', `${SITE_MANAGEMENT_URL}/UpdatePopup`);
        console.log('  - 파라미터:', params);

        // FormData 생성
        const formData = new FormData();

        // 필수 필드
        formData.append('popupId', String(params.popupId));

        // 선택적 필드
        if (params.siteCodeId !== undefined && params.siteCodeId !== null) {
            formData.append('siteCodeId', String(params.siteCodeId));
        }
        if (params.displayOrder !== undefined && params.displayOrder !== null) {
            formData.append('displayOrder', String(params.displayOrder));
        }
        if (params.title) {
            formData.append('title', params.title);
        }
        if (params.url) {
            formData.append('url', params.url);
        }
        if (params.positionX !== undefined && params.positionX !== null) {
            formData.append('positionX', String(params.positionX));
        }
        if (params.positionY !== undefined && params.positionY !== null) {
            formData.append('positionY', String(params.positionY));
        }
        if (params.sizeWidth !== undefined && params.sizeWidth !== null) {
            formData.append('sizeWidth', String(params.sizeWidth));
        }
        if (params.sizeHeight !== undefined && params.sizeHeight !== null) {
            formData.append('sizeHeight', String(params.sizeHeight));
        }
        if (params.startDate) {
            // 날짜 형식 변환: LocalDateTime 형식 (yyyy-MM-ddTHH:mm:ss)
            // .000Z 또는 Z를 제거하여 서버가 기대하는 형식으로 변환
            const formattedStartDate = String(params.startDate).replace(/\.\d{3}Z$/, '').replace(/Z$/, '');
            formData.append('startDate', formattedStartDate);
        }
        if (params.endDate) {
            // 날짜 형식 변환: LocalDateTime 형식 (yyyy-MM-ddTHH:mm:ss)
            // .000Z 또는 Z를 제거하여 서버가 기대하는 형식으로 변환
            const formattedEndDate = String(params.endDate).replace(/\.\d{3}Z$/, '').replace(/Z$/, '');
            formData.append('endDate', formattedEndDate);
        }
        if (params.notAgainFlag) {
            formData.append('notAgainFlag', params.notAgainFlag);
        }
        if (params.activeFlag) {
            formData.append('activeFlag', params.activeFlag);
        }
        if (params.content) {
            formData.append('content', params.content);
        }
        // files 필드 처리 (파일이 있는 경우)
        if (params.files) {
            if (Array.isArray(params.files)) {
                params.files.forEach((file) => {
                    if (file instanceof File || file instanceof Blob) {
                        formData.append('files', file);
                    } else {
                        formData.append('files', String(file));
                    }
                });
            } else if (params.files instanceof File || params.files instanceof Blob) {
                formData.append('files', params.files);
            } else {
                formData.append('files', String(params.files));
            }
        }

        const res = await axios.put(
            `${SITE_MANAGEMENT_URL}/UpdatePopup`,
            formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            }
        );

        console.log('✅ [updatePopup] API 응답:', res.data);

        return res.data;
    },

    // 팝업 삭제
    deletePopup: async (params: DeletePopupParams): Promise<any> => {
        console.log('🗑️ [deletePopup] API 요청 시작');
        console.log('  - URL:', `${SITE_MANAGEMENT_URL}/DeletePopup`);
        console.log('  - 파라미터:', params);

        const res = await axios.delete(
            `${SITE_MANAGEMENT_URL}/DeletePopup`,
            {
                params,
            }
        );

        console.log('✅ [deletePopup] API 응답:', res.data);

        return res.data;
    },
};

export default siteManagementApi;

