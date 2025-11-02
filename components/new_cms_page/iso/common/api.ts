'use client';

import axios from '@/lib/axios';

// 다운로드 사유 입력 파라미터
export interface InsertDownloadReasonParams {
    menu: string; // 메뉴 경로 (ex: 회원관리 > 전체회원)
    title: string; // 다운로드 제목
    downReason: string; // 다운로드 사유
    workCode: string; // E: 엑셀다운로드 사유입력, I: 인설트, U: 업데이트, D: 삭제
}

// 다운로드 사유 입력 응답
export interface InsertDownloadReasonResponse {
    status: number;
    result: {
        resultMsg: string;
    };
}

// 파일 목록 조회 파라미터
export interface GetFileListParams {
    groupId: string; // 그룹 ID
    fileId: string; // 파일 ID
}

// 파일 목록 조회 응답
export interface FileInfo {
    fileNo?: number;
    fileName?: string;
    fileSize?: number;
    filePath?: string;
    fileExtension?: string;
    regDate?: string;
    // 기타 필요한 필드들...
}

export interface GetFileListResponse {
    status: number;
    result: {
        files?: FileInfo[];
        // 기타 필요한 필드들...
    };
}

// 공통 API 함수들
export const useIsoCmsCommonApi = () => {
    // 다운로드 사유 입력
    const insertDownloadReason = async (params: InsertDownloadReasonParams): Promise<InsertDownloadReasonResponse['result']> => {
        // CORS 문제 해결을 위해 Next.js 프록시 사용
        // /api/iso/isoCmsCommon/InsertDownloadReason → http://211.253.241.175:8050/api/v1/ISO/cms/isoCmsCommon/InsertDownloadReason
        const endpoint = `/api/iso/isoCmsCommon/InsertDownloadReason`;

        console.log('📝 [insertDownloadReason] 요청 시작:', {
            endpoint,
            params,
        });

        // POST 요청이지만 파라미터는 query string으로 전달
        const response = await axios.post<InsertDownloadReasonResponse>(
            endpoint,
            null, // body는 비어있음
            {
                params, // query string으로 전달
            }
        );

        console.log('✅ [insertDownloadReason] 응답 받음:', response.data);

        return response.data.result;
    };

    // 파일 목록 조회
    const getFileList = async (params: GetFileListParams): Promise<GetFileListResponse['result']> => {
        // CORS 문제 해결을 위해 Next.js 프록시 사용
        // /api/iso/isoCmsCommon/GetFileList → http://211.253.241.175:8050/api/v1/ISO/cms/isoCmsCommon/GetFileList
        const endpoint = `/api/iso/isoCmsCommon/GetFileList`;

        console.log('📂 [getFileList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetFileListResponse>(endpoint, {
            params, // query string으로 전달
        });

        console.log('✅ [getFileList] 응답 받음:', response.data);

        return response.data.result;
    };

    // 파일 업로드
    const uploadFile = async (file: File, groupId: string = '1'): Promise<{ fileId: string; fileName: string }> => {
        // CORS 문제 해결을 위해 Next.js 프록시 사용
        // /api/iso/isoCmsCommon/UploadFile → http://211.253.241.175:8050/api/v1/ISO/cms/isoCmsCommon/UploadFile
        const endpoint = `/api/iso/isoCmsCommon/UploadFile`;

        console.log('📤 [uploadFile] 요청 시작:', {
            endpoint,
            fileName: file.name,
            fileSize: file.size,
            groupId,
        });

        const formData = new FormData();
        formData.append('file', file);
        formData.append('groupId', groupId);

        const response = await axios.post(endpoint, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });

        console.log('✅ [uploadFile] 응답 받음:', response.data);

        return response.data.result;
    };

    // 위원회 목록 조회
    const getCommitteeList = async (params: {
        searchKeyword?: string;
        searchValue1?: string;
        page?: number;
        size?: number;
    }): Promise<any> => {
        // CORS 문제 해결을 위해 Next.js 프록시 사용
        // /api/iso/isoCmsCommon/GetCommitteeList → http://211.253.241.175:8050/api/v1/ISO/cms/isoCmsCommon/GetCommitteeList
        const endpoint = `/api/iso/isoCmsCommon/GetCommitteeList`;

        console.log('👥 [getCommitteeList] 요청 시작:', {
            endpoint,
            params,
        });

        const cleanParams: any = {
            page: params.page ?? 0,
            size: params.size ?? 10,
        };

        if (params.searchKeyword) {
            cleanParams.searchKeyword = params.searchKeyword;
        }

        if (params.searchValue1) {
            cleanParams.searchValue1 = params.searchValue1;
        }

        const response = await axios.get(endpoint, {
            params: cleanParams,
        });

        console.log('✅ [getCommitteeList] 응답 받음:', response.data);

        return response.data.result;
    };

    return {
        insertDownloadReason,
        getFileList,
        uploadFile,
        getCommitteeList,
    };
};
