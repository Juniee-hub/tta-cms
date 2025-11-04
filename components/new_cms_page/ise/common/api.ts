'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 공통 API
 * 
 * 파일 다운로드, 공통 코드 조회, 파일 목록 조회, 반려 사유 삽입 등의 공통 기능 제공
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

/**
 * 파일 다운로드 파라미터
 */
export interface DownCMSFileParams {
    fileId?: string;
    groupId?: string;
    type: 'board' | 'common' | 'boardZip' | 'commonZip';
    boardId?: string; // type이 boardZip일 경우 필수
}

/**
 * 파일 다운로드 응답
 */
export interface DownCMSFileResponse {
    fileId: number;
    fileName: string;
    fileResource: any; // file resource object
}

/**
 * 공통 코드 목록 조회 파라미터
 */
export interface GetCMSCommonCodeListParams {
    codeGrpSeq: string; // 코드 그룹 시퀀스
}

/**
 * 공통 코드 정보
 */
export interface CMSCommonCode {
    cdSeq: number;          // 코드 시퀀스
    cdNm: string;           // 코드명
    codeGrpSeq: number;     // 코드 그룹 시퀀스
    useYn: 'Y' | 'N';       // 사용 여부
    regDd: string;          // 등록일 (ISO 8601 format)
    regNm: string;          // 등록자명
    cd: string;             // 코드
}

/**
 * 공통 코드 목록 조회 응답
 */
export interface GetCMSCommonCodeListResponse {
    status: number;
    result: CMSCommonCode | CMSCommonCode[]; // 단일 또는 배열
}

/**
 * 파일 목록 조회 파라미터
 */
export interface GetCMSFileListParams {
    fileId: string; // 파일 ID
}

/**
 * 파일 정보
 */
export interface CMSFileInfo {
    fileId: number;         // 파일 ID
    groupId: number;        // 그룹 ID
    originalName: string;   // 원본 파일명
    savedPath: string;      // 저장 경로
}

/**
 * 파일 목록 조회 응답
 */
export interface GetCMSFileListResponse {
    status: number;
    result: CMSFileInfo | CMSFileInfo[]; // 단일 또는 배열
}

/**
 * 반려 사유 삽입 파라미터
 */
export interface InsertRejectReasonParams {
    rejectId?: string;          // 거절 ID (DB 시퀀스로 자동 생성)
    menuId?: string;            // 메뉴 식별자
    targetTable?: string;       // 대상 테이블명
    targetKey: string;          // 대상 테이블의 키 컬럼, 복합일경우, 처리 (required)
    rejectReason: string;       // 반려 사유 (required)
    rejectedBy?: string;        // 반려자 ID (미설정시 userId 사용)
    stuBefore?: string;         // 이전 상태
    stuAfter?: string;          // 변경 후 상태
    isDeleted?: string;         // 삭제 여부 (기본값: 'N')
    userId?: string;            // 사용자 ID (서비스에서 자동 설정)
}

/**
 * 반려 사유 삽입 응답
 */
export interface InsertRejectReasonResponse {
    status: number;
    result: {
        resultMsg: string;
        rejectId?: string;
    };
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 공통 API Hook
 */
export const useIseCmsCommonApi = () => {
    const BASE_URL = '/api/v1/ISE/cms/iseCmsCommon';

    /**
     * 파일 다운로드
     * GET /api/v1/ISE/cms/iseCmsCommon/DownCMSFile
     * 
     * @param params - fileId, groupId, type (board/common/boardZip/commonZip), boardId (type이 boardZip일 경우 필수)
     * @returns { blob: Blob, filename: string } - 파일 데이터와 파일명
     */
    const downCMSFile = async (params: DownCMSFileParams): Promise<{ blob: Blob; filename: string }> => {
        const endpoint = `${BASE_URL}/DownCMSFile`;

        console.log('📥 [downCMSFile] 요청 시작:', {
            endpoint,
            params,
        });

        // type이 boardZip인데 boardId가 없으면 에러
        if (params.type === 'boardZip' && !params.boardId) {
            throw new Error('boardId is required when type is boardZip');
        }

        const response = await axios.get(endpoint, {
            params,
            responseType: 'blob',
            headers: {
                'Accept': 'application/octet-stream, application/json',
            },
        });

        console.log('✅ [downCMSFile] 응답 받음:', {
            contentType: response.headers['content-type'],
            contentDisposition: response.headers['content-disposition'],
        });

        // Content-Disposition 헤더에서 파일명 추출
        let filename = 'download';
        const contentDisposition = response.headers['content-disposition'];
        if (contentDisposition) {
            // filename*=UTF-8''파일명.ext 형식 처리
            const filenameMatch = contentDisposition.match(/filename\*=UTF-8''(.+)|filename="?(.+?)"?$/);
            if (filenameMatch) {
                filename = decodeURIComponent(filenameMatch[1] || filenameMatch[2]);
            }
        }

        return {
            blob: response.data,
            filename,
        };
    };

    /**
     * 공통 코드 목록 조회
     * GET /api/v1/ISE/cms/iseCmsCommon/GetCMSCommonCodeList
     * 
     * @param params - codeGrpSeq (코드 그룹 시퀀스)
     * @returns CMSCommonCode 또는 CMSCommonCode[]
     */
    const getCMSCommonCodeList = async (params: GetCMSCommonCodeListParams): Promise<CMSCommonCode[]> => {
        const endpoint = `${BASE_URL}/GetCMSCommonCodeList`;

        console.log('📋 [getCMSCommonCodeList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetCMSCommonCodeListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getCMSCommonCodeList] 응답 받음:', response.data);

        // 배열 또는 단일 객체를 배열로 정규화
        const result = response.data.result;
        return Array.isArray(result) ? result : [result];
    };

    /**
     * 파일 목록 조회
     * GET /api/v1/ISE/cms/iseCmsCommon/GetCMSFileList
     * 
     * @param params - fileId (파일 ID)
     * @returns CMSFileInfo[]
     */
    const getCMSFileList = async (params: GetCMSFileListParams): Promise<CMSFileInfo[]> => {
        const endpoint = `${BASE_URL}/GetCMSFileList`;

        console.log('📂 [getCMSFileList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetCMSFileListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getCMSFileList] 응답 받음:', response.data);

        // 배열 또는 단일 객체를 배열로 정규화
        const result = response.data.result;
        return Array.isArray(result) ? result : [result];
    };

    /**
     * 반려 사유 삽입
     * POST /api/v1/ISE/cms/iseCmsCommon/InsertRejectReason
     * 
     * @param params - targetKey(required), rejectReason(required), 기타 선택 필드들
     * @returns InsertRejectReasonResponse['result']
     * 
     * Query Parameters로 전송됨
     */
    const insertRejectReason = async (params: InsertRejectReasonParams): Promise<InsertRejectReasonResponse['result']> => {
        const endpoint = `${BASE_URL}/InsertRejectReason`;

        console.log('📝 [insertRejectReason] 요청 시작:', {
            endpoint,
            params,
        });

        // POST지만 query parameter로 전송
        const response = await axios.post<InsertRejectReasonResponse>(
            endpoint,
            null,
            { params }
        );

        console.log('✅ [insertRejectReason] 응답 받음:', response.data);

        return response.data.result;
    };

    return {
        downCMSFile,
        getCMSCommonCodeList,
        getCMSFileList,
        insertRejectReason,
    };
};



