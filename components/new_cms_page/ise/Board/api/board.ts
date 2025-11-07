'use client';

import axios from 'axios';

/**
 * ISE CMS 알림마당 API
 * 
 * 게시판 목록/상세 조회, 게시판 내용 삽입/수정, 답변 삽입/수정, 파일 다운로드
 */

const BASE_URL = `${process.env.NEXT_PUBLIC_ISE_API_URL || 'http://211.253.241.175:8030'}/api/v1/ISE/cms/board`;
const COMMON_BASE_URL = `${process.env.NEXT_PUBLIC_ISE_API_URL || 'http://211.253.241.175:8030'}/api/v1/ISE/cms/iseCmsCommon`;

// ============================================================================
// Types & Interfaces
// ============================================================================

/**
 * 게시판 타입 상수
 */
export const BOARD_TYPES = {
    NOTICE: '12',       // 공지사항
    FAQ: '13',          // FAQ
    QNA: '14',          // Q&A
    DATA_ROOM: '15',    // 자료실
    PUBLICATIONS: '1000000747',  // 발간물
    CERTIFICATES: '1000000748',  // 증명서 발급
} as const;

/**
 * 사이트 코드 상수
 */
export const SITE_CODES = {
    PORTAL: '2',                  // 표준화포털
    STRATEGY: '3',                // 표준화전략
    ICT_ADVISORY: '4',            // ICT표준기술자문시스템
    PARTICIPANT: '5',             // 사업참가자
    COMMITTEE: '6',               // 표준화위원회
    GLOSSARY: '7',                // 용어사전
    EXPERT: '8',                  // 국제표준전문가
    ICT_FORUM: '9',               // ICT표준화포럼
    ISO: '10',                    // ISO
    THREE_GPP: '1000000322',      // 3gpp
} as const;

/**
 * 게시판 목록 조회 파라미터
 */
export interface GetBoardListParams {
    siteCodeId: string;           // 필수: 사이트 구분
    boardType: string;            // 필수: 고객센터 구분
    searchType?: string;          // 검색 필터 (title, createdDate, creator, creatorNm, content)
    keyword?: string;             // 키워드
    startDate?: string;           // 등록일 검색 - 시작일 (yyyy-MM-dd HH:mm:ss)
    endDate?: string;             // 등록일 검색 - 종료일 (yyyy-MM-dd HH:mm:ss)
    page?: number;                // 페이지 번호
    size?: number;                // 페이지 사이즈
    sort?: string;                // 정렬
}

/**
 * Pageable 정보
 */
export interface Pageable {
    pageNumber: number;
    pageSize: number;
    sort: {
        sorted: boolean;
        unsorted: boolean;
        empty: boolean;
    };
    paged: boolean;
    unpaged: boolean;
    offset: number;
}

/**
 * 게시판 답변 정보
 */
export interface AnswerInfo {
    answerId: number;
    answer: string;
    answerDate?: string;
    answerer?: string;
}

/**
 * 게시판 항목 정보
 */
export interface BoardItem {
    createdDate: string;
    updatedDate: string;
    creator: string;
    updater: string;
    boardId: number;
    siteCodeId: number;
    boardType: number;
    title: string;
    viewCount: number;
    faqClass?: number;
    processStatus?: number;
    secretFlag: string;
    potShowFlag?: string;
    pinnedFlag?: string;
    downloadCount?: number;
    publishedDate?: string;
    hasFile?: string;
    rowNum: number;
    fileName?: string;
    filePath?: string;
    fileId?: number;
    email?: string;
    answerInfo?: AnswerInfo | null;
}

/**
 * 게시판 목록 조회 응답
 */
export interface GetBoardListResponse {
    status: number;
    result: {
        boardList: {
            totalElements: number;
            totalPages: number;
            pageable: Pageable;
            sort: {
                sorted: boolean;
                unsorted: boolean;
                empty: boolean;
            };
            first: boolean;
            numberOfElements: number;
            last: boolean;
            size: number;
            content: BoardItem[];
            number: number;
            empty: boolean;
        };
    };
}

/**
 * 게시판 상세 조회 파라미터
 */
export interface GetBoardDetailParams {
    boardId: string | number;     // 고객센터 id
}

/**
 * 게시판 파일 정보
 */
export interface BoardFile {
    fileId: number;
    groupId?: number;
    fileName: string;
    fileSize?: number;
    filePath: string;
}

/**
 * 게시판 상세 정보
 */
export interface BoardDetail {
    createdDate: string;
    updatedDate: string;
    creator: string;
    updater: string;
    boardId: number;
    siteCodeId: number;
    boardType: number;
    title: string;
    content?: string;
    viewCount: number;
    faqClass?: number;
    processStatus?: number;
    secretFlag: string;
    potShowFlag?: string;
    pinnedFlag?: string;
    downloadCount?: number;
    publishedDate?: string;
    hasFile?: string;
    email?: string;
    files?: BoardFile[];
    answerInfo?: AnswerInfo | null;
}

/**
 * 게시판 상세 조회 응답
 */
export interface GetBoardDetailResponse {
    status: number;
    result: BoardDetail;
}

/**
 * 게시판 내용 삽입 파라미터
 */
export interface CreateBoardPostParams {
    title: string;                // 제목
    content: string;              // 내용
    answer?: string;              // 답변 (Q&A 등)
    faqClass?: number;            // FAQ 분류
    pinnedFlag?: string;          // 상단 고정 여부 (Y/N)
    secretFlag?: string;          // 비밀글 여부 (Y/N)
    potShowFlag?: string;         // 포털 노출 여부 (Y/N)
    publishedDate?: string;       // 게시일
    siteCodeId: number;           // 사이트 코드
    boardType: number;            // 게시판 타입
    email?: string;               // 이메일
    files?: string[];             // 파일
    screenType: string;           // 화면 타입 (CMS)
}

/**
 * 게시판 내용 삽입 응답
 */
export interface CreateBoardPostResponse {
    resultMsg: string;
    boardId?: number;
}

/**
 * 게시판 수정 파라미터
 */
export interface UpdateCmsBoardParams {
    boardId: number;
    title?: string;
    content?: string;
    answer?: string;
    faqClass?: number;
    pinnedFlag?: string;
    secretFlag?: string;
    potShowFlag?: string;
    publishedDate?: string;
    files?: string[];
    screenType?: string;
}

/**
 * 게시판 수정 응답
 */
export interface UpdateCmsBoardResponse {
    resultMsg: string;
    boardId?: number;
}

/**
 * 답변 삽입 파라미터
 */
export interface InsertAnswerParams {
    boardId: number;              // 게시판 ID
    answer: string;               // 답변 내용
    files?: string[];             // 파일
}

/**
 * 답변 삽입 응답
 */
export interface InsertAnswerResponse {
    resultMsg: string;
    answerId?: number;
}

/**
 * 답변 수정 파라미터
 */
export interface UpdateAnswerParams {
    boardId: number;
    answer: string;
    files?: string[];
}

/**
 * 답변 수정 응답
 */
export interface UpdateAnswerResponse {
    resultMsg: string;
}

/**
 * 게시판 파일 다운로드 파라미터
 */
export interface DownloadBoardFileParams {
    fileId?: string | number;     // board, common일 경우
    groupId?: string | number;    // boardZip, commonZip일 경우
    type: 'board' | 'common' | 'boardZip' | 'commonZip';  // 파일 타입
    boardId?: string | number;    // type이 boardZip일 경우 필수
}

/**
 * CMS 파일 정보 (Board 전용)
 */
export interface CMSFile {
    fileId: number;
    refId: number;
    fileName: string;
    fileSize: number;
    filePath: string;
    fileExtension?: string;
    createdDate?: string;
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * 게시판 목록 조회
 * GET /api/v1/ISE/cms/board/GetBoardList
 */
export const getBoardList = async (params: GetBoardListParams): Promise<GetBoardListResponse> => {
    const endpoint = `${BASE_URL}/GetBoardList`;

    console.log('📋 [getBoardList] 요청 시작:', {
        endpoint,
        params,
    });

    const response = await axios.get<GetBoardListResponse>(endpoint, {
        params: {
            siteCodeId: params.siteCodeId,
            boardType: params.boardType,
            searchType: params.searchType,
            keyword: params.keyword,
            startDate: params.startDate,
            endDate: params.endDate,
            page: params.page || 0,
            size: params.size || 10,
            sort: params.sort,
        },
        headers: {
            'accept': 'application/json;charset=UTF-8',
        },
    });

    console.log('✅ [getBoardList] 응답 받음:', response.data);

    return response.data;
};

/**
 * 게시판 상세 조회
 * GET /api/v1/ISE/cms/board/GetBoardDetail
 */
export const getBoardDetail = async (params: GetBoardDetailParams): Promise<GetBoardDetailResponse> => {
    const endpoint = `${BASE_URL}/GetBoardDetail`;

    console.log('🔍 [getBoardDetail] 요청 시작:', {
        endpoint,
        params,
    });

    const response = await axios.get<GetBoardDetailResponse>(endpoint, {
        params: {
            boardId: params.boardId,
        },
        headers: {
            'accept': 'application/json;charset=UTF-8',
        },
    });

    console.log('✅ [getBoardDetail] 응답 받음:', response.data);

    return response.data;
};

/**
 * 게시판 파일 다운로드
 * GET /api/v1/ISE/cms/board/DownloadBoardFile
 */
export const downloadBoardFile = async (params: DownloadBoardFileParams): Promise<Blob> => {
    const endpoint = `${BASE_URL}/DownloadBoardFile`;

    console.log('📥 [downloadBoardFile] 요청 시작:', {
        endpoint,
        params,
    });

    const response = await axios.get(endpoint, {
        params: {
            fileId: params.fileId,
            groupId: params.groupId,
            type: params.type,
            boardId: params.boardId,
        },
        headers: {
            'accept': 'application/json;charset=UTF-8',
        },
        responseType: 'blob',
    });

    console.log('✅ [downloadBoardFile] 응답 받음');

    return response.data;
};

/**
 * 게시판 내용 삽입
 * POST /api/v1/ISE/cms/board/CreateBoardPost
 */
export const createBoardPost = async (params: CreateBoardPostParams): Promise<CreateBoardPostResponse> => {
    const endpoint = `${BASE_URL}/CreateBoardPost`;

    console.log('✏️ [createBoardPost] 요청 시작:', {
        endpoint,
        params,
    });

    // query 파라미터로 전송
    const response = await axios.post<CreateBoardPostResponse>(
        endpoint,
        {},
        {
            params: {
                title: params.title,
                content: params.content,
                answer: params.answer,
                faqClass: params.faqClass,
                pinnedFlag: params.pinnedFlag || 'N',
                secretFlag: params.secretFlag || 'N',
                potShowFlag: params.potShowFlag || '',
                publishedDate: params.publishedDate,
                siteCodeId: params.siteCodeId,
                boardType: params.boardType,
                email: params.email,
                files: params.files,
                screenType: params.screenType || 'CMS',
            },
            headers: {
                'accept': 'application/json;charset=UTF-8',
            },
        }
    );

    console.log('✅ [createBoardPost] 응답 받음:', response.data);

    return response.data;
};

/**
 * 답변 삽입
 * POST /api/v1/ISE/cms/board/InsertAnswer
 */
export const insertAnswer = async (params: InsertAnswerParams): Promise<InsertAnswerResponse> => {
    const endpoint = `${BASE_URL}/InsertAnswer`;

    console.log('💬 [insertAnswer] 요청 시작:', {
        endpoint,
        params,
    });

    const response = await axios.post<InsertAnswerResponse>(
        endpoint,
        {},
        {
            params: {
                boardId: params.boardId,
                answer: params.answer,
                files: params.files,
            },
            headers: {
                'accept': 'application/json;charset=UTF-8',
            },
        }
    );

    console.log('✅ [insertAnswer] 응답 받음:', response.data);

    return response.data;
};

/**
 * 답변 수정
 * POST /api/v1/ISE/cms/board/UpdateAnswer
 */
export const updateAnswer = async (params: UpdateAnswerParams): Promise<UpdateAnswerResponse> => {
    const endpoint = `${BASE_URL}/UpdateAnswer`;

    console.log('✏️ [updateAnswer] 요청 시작:', {
        endpoint,
        params,
    });

    const response = await axios.post<UpdateAnswerResponse>(
        endpoint,
        {},
        {
            params: {
                boardId: params.boardId,
                answer: params.answer,
                files: params.files,
            },
            headers: {
                'accept': 'application/json;charset=UTF-8',
            },
        }
    );

    console.log('✅ [updateAnswer] 응답 받음:', response.data);

    return response.data;
};

/**
 * 게시판 수정
 * POST /api/v1/ISE/cms/board/updateCmsBoard
 */
export const updateCmsBoard = async (params: UpdateCmsBoardParams): Promise<UpdateCmsBoardResponse> => {
    const endpoint = `${BASE_URL}/updateCmsBoard`;

    console.log('📝 [updateCmsBoard] 요청 시작:', {
        endpoint,
        params,
    });

    const response = await axios.post<UpdateCmsBoardResponse>(
        endpoint,
        {},
        {
            params: {
                boardId: params.boardId,
                title: params.title,
                content: params.content,
                answer: params.answer,
                faqClass: params.faqClass,
                pinnedFlag: params.pinnedFlag,
                secretFlag: params.secretFlag,
                potShowFlag: params.potShowFlag,
                publishedDate: params.publishedDate,
                files: params.files,
                screenType: params.screenType || 'CMS',
            },
            headers: {
                'accept': 'application/json;charset=UTF-8',
            },
        }
    );

    console.log('✅ [updateCmsBoard] 응답 받음:', response.data);

    return response.data;
};

/**
 * 공통 API 사용 안내:
 * - GetCMSFileList: components/new_cms_page/ise/common/api.ts의 getCMSFileList 사용
 * - DownCMSFile: components/new_cms_page/ise/common/api.ts의 downCMSFile 사용
 */

