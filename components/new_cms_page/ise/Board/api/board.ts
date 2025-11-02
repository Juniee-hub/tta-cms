'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 알림마당 API
 * 
 * 게시판 목록/상세 조회, 게시판 내용 삽입/수정, 답변 삽입/수정, 파일 다운로드
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

/**
 * 게시판 목록 조회 파라미터
 */
export interface GetBoardListParams {
    boardType?: string;
    searchKeyword?: string;
    searchValue?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    size?: number;
}

/**
 * 게시판 항목 정보
 */
export interface BoardItem {
    boardId: string;
    boardType: string;
    boardTitle: string;
    boardContent?: string;
    boardAuthor: string;
    boardViewCount?: number;
    boardStatus?: string;
    hasAnswer?: boolean;
    fileCount?: number;
    regDate: string;
    modDate?: string;
}

/**
 * 게시판 목록 조회 응답
 */
export interface GetBoardListResponse {
    status: number;
    result: {
        boards: BoardItem[];
        totalCount: number;
        totalPages: number;
        currentPage: number;
    };
}

/**
 * 게시판 상세 조회 파라미터
 */
export interface GetBoardDetailParams {
    boardId: string;
}

/**
 * 게시판 상세 정보
 */
export interface BoardDetail {
    boardId: string;
    boardType: string;
    boardTitle: string;
    boardContent: string;
    boardAuthor: string;
    boardAuthorId?: string;
    boardViewCount: number;
    boardStatus?: string;
    hasAnswer: boolean;
    answer?: BoardAnswer;
    files?: BoardFile[];
    regDate: string;
    modDate?: string;
}

/**
 * 게시판 답변 정보
 */
export interface BoardAnswer {
    answerId: string;
    boardId: string;
    answerContent: string;
    answerAuthor: string;
    answerAuthorId?: string;
    regDate: string;
    modDate?: string;
}

/**
 * 게시판 파일 정보
 */
export interface BoardFile {
    fileId: string;
    fileName: string;
    fileSize: number;
    filePath: string;
    regDate: string;
}

/**
 * 게시판 상세 조회 응답
 */
export interface GetBoardDetailResponse {
    status: number;
    result: {
        board: BoardDetail;
    };
}

/**
 * 게시판 내용 삽입 파라미터
 */
export interface CreateBoardPostParams {
    boardType: string;
    boardTitle: string;
    boardContent: string;
    boardAuthor?: string;
    files?: File[];
}

/**
 * 게시판 내용 삽입 응답
 */
export interface CreateBoardPostResponse {
    status: number;
    result: {
        resultMsg: string;
        boardId: string;
    };
}

/**
 * 게시판 수정 파라미터
 */
export interface UpdateCmsBoardParams {
    boardId: string;
    boardTitle?: string;
    boardContent?: string;
    boardStatus?: string;
    files?: File[];
}

/**
 * 게시판 수정 응답
 */
export interface UpdateCmsBoardResponse {
    status: number;
    result: {
        resultMsg: string;
        boardId: string;
    };
}

/**
 * 답변 삽입 파라미터
 */
export interface InsertAnswerParams {
    boardId: string;
    answerContent: string;
    answerAuthor?: string;
}

/**
 * 답변 삽입 응답
 */
export interface InsertAnswerResponse {
    status: number;
    result: {
        resultMsg: string;
        answerId: string;
    };
}

/**
 * 답변 수정 파라미터
 */
export interface UpdateAnswerParams {
    answerId: string;
    answerContent: string;
}

/**
 * 답변 수정 응답
 */
export interface UpdateAnswerResponse {
    status: number;
    result: {
        resultMsg: string;
        answerId: string;
    };
}

/**
 * 게시판 파일 다운로드 파라미터
 */
export interface DownloadBoardFileParams {
    fileId: string;
    fileName?: string;
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 알림마당 API Hook
 */
export const useIseBoardApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/board';

    /**
     * 게시판 목록 조회
     * GET /api/v1/ISE/cms/board/GetBoardList
     */
    const getBoardList = async (params?: GetBoardListParams): Promise<GetBoardListResponse['result']> => {
        const endpoint = `${BASE_URL}/GetBoardList`;

        console.log('📋 [getBoardList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetBoardListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getBoardList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 게시판 상세 조회
     * GET /api/v1/ISE/cms/board/GetBoardDetail
     */
    const getBoardDetail = async (params: GetBoardDetailParams): Promise<BoardDetail> => {
        const endpoint = `${BASE_URL}/GetBoardDetail`;

        console.log('🔍 [getBoardDetail] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetBoardDetailResponse>(endpoint, {
            params,
        });

        console.log('✅ [getBoardDetail] 응답 받음:', response.data);

        return response.data.result.board;
    };

    /**
     * 게시판 내용 삽입
     * POST /api/v1/ISE/cms/board/CreateBoardPost
     */
    const createBoardPost = async (params: CreateBoardPostParams): Promise<CreateBoardPostResponse['result']> => {
        const endpoint = `${BASE_URL}/CreateBoardPost`;

        console.log('✏️ [createBoardPost] 요청 시작:', {
            endpoint,
            params,
        });

        // 파일이 있으면 FormData로 전송
        let requestData: any = params;
        let headers: any = {};

        if (params.files && params.files.length > 0) {
            const formData = new FormData();
            formData.append('boardType', params.boardType);
            formData.append('boardTitle', params.boardTitle);
            formData.append('boardContent', params.boardContent);
            if (params.boardAuthor) {
                formData.append('boardAuthor', params.boardAuthor);
            }
            params.files.forEach((file) => {
                formData.append('files', file);
            });
            requestData = formData;
            headers = { 'Content-Type': 'multipart/form-data' };
        }

        const response = await axios.post<CreateBoardPostResponse>(endpoint, requestData, { headers });

        console.log('✅ [createBoardPost] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 게시판 수정
     * PUT /api/v1/ISE/cms/board/updateCmsBoard
     */
    const updateCmsBoard = async (params: UpdateCmsBoardParams): Promise<UpdateCmsBoardResponse['result']> => {
        const endpoint = `${BASE_URL}/updateCmsBoard`;

        console.log('📝 [updateCmsBoard] 요청 시작:', {
            endpoint,
            params,
        });

        // 파일이 있으면 FormData로 전송
        let requestData: any = params;
        let headers: any = {};

        if (params.files && params.files.length > 0) {
            const formData = new FormData();
            formData.append('boardId', params.boardId);
            if (params.boardTitle) {
                formData.append('boardTitle', params.boardTitle);
            }
            if (params.boardContent) {
                formData.append('boardContent', params.boardContent);
            }
            if (params.boardStatus) {
                formData.append('boardStatus', params.boardStatus);
            }
            params.files.forEach((file) => {
                formData.append('files', file);
            });
            requestData = formData;
            headers = { 'Content-Type': 'multipart/form-data' };
        }

        const response = await axios.put<UpdateCmsBoardResponse>(endpoint, requestData, { headers });

        console.log('✅ [updateCmsBoard] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 답변 삽입
     * POST /api/v1/ISE/cms/board/InsertAnswer
     */
    const insertAnswer = async (params: InsertAnswerParams): Promise<InsertAnswerResponse['result']> => {
        const endpoint = `${BASE_URL}/InsertAnswer`;

        console.log('💬 [insertAnswer] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.post<InsertAnswerResponse>(endpoint, params);

        console.log('✅ [insertAnswer] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 답변 수정
     * PUT /api/v1/ISE/cms/board/UpdateAnswer
     */
    const updateAnswer = async (params: UpdateAnswerParams): Promise<UpdateAnswerResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdateAnswer`;

        console.log('✏️ [updateAnswer] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<UpdateAnswerResponse>(endpoint, params);

        console.log('✅ [updateAnswer] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 게시판 파일 다운로드
     * GET /api/v1/ISE/cms/board/DownloadBoardFile
     */
    const downloadBoardFile = async (params: DownloadBoardFileParams): Promise<Blob> => {
        const endpoint = `${BASE_URL}/DownloadBoardFile`;

        console.log('📥 [downloadBoardFile] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, {
            params,
            responseType: 'blob',
        });

        console.log('✅ [downloadBoardFile] 응답 받음');

        return response.data;
    };

    return {
        getBoardList,
        getBoardDetail,
        createBoardPost,
        updateCmsBoard,
        insertAnswer,
        updateAnswer,
        downloadBoardFile,
    };
};



