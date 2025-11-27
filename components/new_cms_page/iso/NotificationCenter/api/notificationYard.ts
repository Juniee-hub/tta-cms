import axios from '@/lib/axios';

// CORS 문제 해결을 위해 Next.js 프록시 사용
// next.config.js 프록시: /api/iso/:path* → http://211.253.241.175:8050/api/v1/ISO/cms/:path*
const API_ROOT = `/api/iso`;
const NOTIFICATION_YARD_URL = `${API_ROOT}/notificationYard`;

// 게시판 목록 조회 파라미터
export interface BoardListParams {
    siteCodeId?: string | number; // 사이트 코드 ID
    boardType?: string | number; // 알림마당 유형
    searchType?: 'title' | 'createdDate' | 'creator' | 'creatorNm' | 'content'; // 검색 유형
    keyword?: string; // 검색 키워드
    startDate?: string; // 검색 시작일(작성일 기준)
    endDate?: string; // 검색 종료일(작성일 기준)
    page?: number; // 페이지 번호 (0-based)
    size?: number; // 페이지 크기
    sort?: string[]; // 정렬 기준
}

// 게시판 목록 아이템
export interface BoardItem {
    createdDate?: string;
    updatedDate?: string;
    creator?: string;
    updater?: string;
    boardId: number;
    siteCodeId: number;
    boardType: number;
    title: string;
    content?: string;
    viewCount?: number;
    faqClass?: number;
    processStatus?: number;
    secretFlag?: string;
    potShowFlag?: string;
    publishedDate?: string;
    pinnedFlag?: string;
    email?: string;
    files?: FileInfo[];
}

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

// 게시판 목록 응답
export interface BoardListResponse {
    status: number;
    result: {
        boardList: {
            content: BoardItem[];
            pageable: Pageable;
            last: boolean;
            totalElements: number;
            totalPages: number;
            sort: {
                sorted: boolean;
                unsorted: boolean;
                empty: boolean;
            };
            first: boolean;
            numberOfElements: number;
            size: number;
            number: number;
            empty: boolean;
        };
    };
}

// 게시판 상세 조회 파라미터
export interface BoardDetailParams {
    boardId: string | number; // 게시판 ID
    siteCodeId?: string | number; // 사이트 코드 ID
    boardType?: string | number; // 게시판 유형
}

// 파일 정보
export interface FileInfo {
    fileId: number;
    fileName: string;
    groupId: number;
}

// 답변 정보
export interface AnswerInfo {
    createdDate?: string;
    updatedDate?: string;
    creator?: string;
    updater?: string;
    answerId: number;
    answer: string;
}

// 게시판 상세 정보
export interface BoardDetail {
    createdDate?: string;
    updatedDate?: string;
    creator?: string;
    updater?: string;
    boardId: number;
    siteCodeId: number;
    boardType: number;
    title: string;
    content: string;
    viewCount?: number;
    faqClass?: number;
    processStatus?: number;
    secretFlag?: string;
    potShowFlag?: string;
    publishedDate?: string;
    pinnedFlag?: string;
    screenType?: string;
    files?: FileInfo[];
    answerInfo?: AnswerInfo;
    email?: string;
}

// 게시판 상세 응답
export interface BoardDetailResponse {
    status: number;
    result: BoardDetail;
}

// 게시판 생성/수정 파라미터
export interface InsertBoardParams {
    files?: File[] | string; // 파일 목록
    screenType?: string; // 화면 유형
    siteCodeId: string | number; // 사이트 구분 (필수)
    boardType: string | number; // 고객센터 구분 (필수)
    email?: string; // 이메일 (사이트코드 8 & 보드타입 14 또는 1000000748일 때 필수)
    title: string; // 게시물 제목 (필수)
    content: string; // 게시물 내용 (필수)
    answer?: string; // Q&A 답변 내용
    faqClass?: string | number; // FAQ 분류 ID
    pinnedFlag?: string; // 상단 고정 여부 (Y/N)
    secretFlag?: string; // 비밀글 여부 (Y/N)
    potShowFlag?: string; // 포털 표출 여부 (Y/N)
    publishedDate?: string; // 발행일시 (yyyy-MM-dd'T'HH:mm:ss)
}

// 게시판 수정 파라미터
export interface UpdateBoardParams {
    boardId: string | number; // 게시판 ID (필수)
    deleteFileIds?: number[]; // 삭제할 파일 ID 목록
    title: string; // 게시물 제목 (필수)
    content: string; // 게시물 내용 (필수)
    screenType?: string; // 화면 유형
    answer?: string; // Q&A 답변 내용
    faqClass?: string | number; // FAQ 분류 ID
    pinnedFlag?: string; // 상단 고정 여부 (Y/N)
    secretFlag?: string; // 비밀글 여부 (Y/N)
    potShowFlag?: string; // 포털 표출 여부 (Y/N)
    publishedDate?: string; // 발행일시 (yyyy-MM-dd'T'HH:mm:ss)
    files?: File[] | string; // 파일 목록
}

// 게시판 삭제 파라미터
export interface DeleteBoardParams {
    boardId: string | number; // 게시판 ID
}

// 게시판 삭제 응답
export interface DeleteBoardResponse {
    status: number;
    result?: any;
}

export const notificationYardApi = {
    // 게시판 목록 조회
    getBoardList: async (params?: BoardListParams): Promise<BoardListResponse['result']> => {
        // 필수 파라미터에 기본값 설정
        const apiParams: any = {
            siteCodeId: params?.siteCodeId ?? 10, // 기본값: 10 (ISO)
            boardType: params?.boardType ?? 12, // 기본값: 12 (공지사항)
            page: params?.page ?? 0,
            size: params?.size ?? 20,
        };

        // 선택적 파라미터 추가
        if (params?.searchType) {
            apiParams.searchType = params.searchType;
        }
        if (params?.keyword) {
            apiParams.keyword = params.keyword;
        }
        if (params?.startDate) {
            apiParams.startDate = params.startDate;
        }
        if (params?.endDate) {
            apiParams.endDate = params.endDate;
        }
        if (params?.sort) {
            apiParams.sort = params.sort;
        }

        console.log('📋 [getBoardList] API 요청 시작');
        console.log('  - URL:', `${NOTIFICATION_YARD_URL}/GetBoardList`);
        console.log('  - 파라미터:', apiParams);

        const res = await axios.get<BoardListResponse>(`${NOTIFICATION_YARD_URL}/GetBoardList`, {
            params: apiParams,
            paramsSerializer: {
                indexes: null,
            },
        });

        console.log('✅ [getBoardList] API 응답:', res.data);

        return res.data.result;
    },

    // 게시판 상세 조회
    getBoardDetail: async (params: BoardDetailParams): Promise<BoardDetail> => {
        console.log('📄 [getBoardDetail] API 요청 시작');
        console.log('  - URL:', `${NOTIFICATION_YARD_URL}/GetBoardDetails`);
        console.log('  - 파라미터:', params);

        const detailParams: Record<string, string | number> = {
            boardId: params.boardId,
        };

        if (params.siteCodeId !== undefined) {
            detailParams.siteCodeId = params.siteCodeId;
        }
        if (params.boardType !== undefined) {
            detailParams.boardType = params.boardType;
        }

        const res = await axios.get<BoardDetailResponse>(`${NOTIFICATION_YARD_URL}/GetBoardDetails`, {
            params: detailParams,
        });

        console.log('✅ [getBoardDetail] API 응답:', res.data);

        return res.data.result;
    },

    // 게시판 생성
    insertBoard: async (params: InsertBoardParams): Promise<any> => {
        console.log('📝 [insertBoard] API 요청 시작');
        console.log('  - URL:', `${NOTIFICATION_YARD_URL}/InsertBoard`);
        console.log('  - 파라미터:', params);

        // FormData 생성
        const formData = new FormData();

        // 필수 필드
        formData.append('siteCodeId', String(params.siteCodeId));
        formData.append('boardType', String(params.boardType));
        formData.append('title', params.title);
        formData.append('content', params.content);

        // 선택적 필드
        if (params.screenType && params.screenType.trim() !== '') {
            formData.append('screenType', params.screenType);
        } else {
            formData.append('screenType', 'CMS');
        }
        if (params.email) {
            formData.append('email', params.email);
        }
        // FAQ(boardType=13)일 경우 answer 필수
        if (params.boardType === '13' || params.boardType === 13) {
            formData.append('answer', params.answer || '');
        } else if (params.answer) {
            formData.append('answer', params.answer);
        }
        if (params.faqClass !== undefined) {
            formData.append('faqClass', String(params.faqClass));
        }
        if (params.pinnedFlag) {
            formData.append('pinnedFlag', params.pinnedFlag);
        }
        if (params.secretFlag) {
            formData.append('secretFlag', params.secretFlag);
        }
        if (params.potShowFlag) {
            formData.append('potShowFlag', params.potShowFlag);
        }
        if (params.publishedDate) {
            formData.append('publishedDate', params.publishedDate);
        }

        // 파일 처리
        if (params.files) {
            if (Array.isArray(params.files)) {
                params.files.forEach((file) => {
                    formData.append('files', file);
                });
            } else {
                formData.append('files', params.files);
            }
        } else {
            formData.append('files', new Blob(), '');
        }

        const res = await axios.post(`${NOTIFICATION_YARD_URL}/InsertBoard`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });

        console.log('✅ [insertBoard] API 응답:', res.data);

        return res.data;
    },

    // 게시판 수정
    updateBoard: async (params: UpdateBoardParams): Promise<any> => {
        console.log('📝 [updateBoard] API 요청 시작');
        console.log('  - URL:', `${NOTIFICATION_YARD_URL}/UpdateBoard`);
        console.log('  - 파라미터:', params);

        const queryParams: any = {
            boardId: params.boardId,
            title: params.title,
            content: params.content,
        };

        // 선택적 파라미터 추가
        if (params.deleteFileIds && params.deleteFileIds.length > 0) {
            queryParams.deleteFileIds = params.deleteFileIds;
        }
        // answer가 undefined가 아닌 경우 항상 전송 (FAQ일 경우 필수)
        if (params.answer !== undefined) {
            queryParams.answer = params.answer;
        }
        if (params.faqClass !== undefined) {
            queryParams.faqClass = params.faqClass;
        }
        if (params.pinnedFlag) {
            queryParams.pinnedFlag = params.pinnedFlag;
        }
        if (params.secretFlag) {
            queryParams.secretFlag = params.secretFlag;
        }
        if (params.potShowFlag) {
            queryParams.potShowFlag = params.potShowFlag;
        }
        if (params.screenType !== undefined) {
            queryParams.screenType = params.screenType;
        }
        if (params.publishedDate) {
            queryParams.publishedDate = params.publishedDate;
        }
        if (params.files) {
            queryParams.files = params.files;
        }

        const res = await axios.put(
            `${NOTIFICATION_YARD_URL}/UpdateBoard`,
            null,
            {
                params: queryParams,
                paramsSerializer: {
                    indexes: null,
                },
            }
        );

        console.log('✅ [updateBoard] API 응답:', res.data);

        return res.data;
    },

    // 게시판 삭제
    deleteBoard: async (params: DeleteBoardParams): Promise<DeleteBoardResponse> => {
        console.log('🗑️ [deleteBoard] API 요청 시작');
        console.log('  - URL:', `${NOTIFICATION_YARD_URL}/DeleteBoard`);
        console.log('  - 파라미터:', params);

        const res = await axios.delete<DeleteBoardResponse>(`${NOTIFICATION_YARD_URL}/DeleteBoard`, {
            params: {
                boardId: params.boardId,
            },
        });

        console.log('✅ [deleteBoard] API 응답:', res.data);

        return res.data;
    },
};

export default notificationYardApi;

