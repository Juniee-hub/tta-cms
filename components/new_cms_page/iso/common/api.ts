'use client';

import { useMemo } from 'react';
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

export interface UploadFileResult {
    fileId?: string;
    fileName?: string;
    groupId?: string;
    fileSize?: number;
    contentType?: string;
}

export interface DownloadFileParams {
    fileId?: string | number;
    groupId?: string | number;
    type: 'common' | 'commonZip' | 'board' | 'boardZip'; // 필수: 첨부파일 유형 지정
    boardId?: string; // type이 boardZip일 경우 필수
}

export interface DownloadFileResult {
    blob: Blob;
    fileName?: string;
}

export interface CommitteeSummary {
    no?: number;
    cmtType?: string;
    cmtName?: string;
    cmtNameKor?: string;
    cmtNameEng?: string;
    status?: string;
    councilRef?: number;
    councilName?: string;
}

export interface CommitteeListResult {
    list: CommitteeSummary[];
    totalElements: number;
}

// 공통 API 함수들
export const useIsoCmsCommonApi = () => {
    // useMemo를 사용하여 함수 참조를 안정화 (무한 루프 방지)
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
    const uploadFile = async (
        file: File,
        options: {
            groupId?: string;
            siteCodeId?: string;
            entity?: string;
            type?: string;
            creator?: string;
        } = {}
    ): Promise<UploadFileResult> => {
        // CORS 문제 해결을 위해 Next.js 프록시 사용
        // /api/iso/isoCmsCommon/UploadFile → http://211.253.241.175:8050/api/v1/ISO/cms/isoCmsCommon/UploadFile
        const endpoint = `/api/iso/isoCmsCommon/UploadFile`;

        const { groupId, siteCodeId = '10', entity = 'COMMON', type = 'ATTA', creator } = options;

        console.log('📤 [uploadFile] 요청 시작:', {
            endpoint,
            fileName: file.name,
            fileSize: file.size,
            groupId,
        });

        const formData = new FormData();
        formData.append('files', file);
        if (groupId) {
            formData.append('groupId', groupId);
        }
        formData.append('siteCodeId', siteCodeId);
        formData.append('entity', entity);
        formData.append('type', type);
        if (creator) {
            formData.append('creator', creator);
        }

        const response = await axios.post(endpoint, formData);

        console.log('✅ [uploadFile] 응답 받음:', response.data);

        let resultPayload: any = response.data?.result ?? response.data;

        if (Array.isArray(resultPayload)) {
            resultPayload = resultPayload[0];
        }

        if (!resultPayload) {
            throw new Error('파일 업로드 결과가 비어 있습니다.');
        }

        // fileId와 groupId를 문자열로 변환 (API가 숫자로 반환할 수 있음)
        const uploadResult: UploadFileResult = {
            fileId: resultPayload.fileId != null ? String(resultPayload.fileId) : undefined,
            fileName: resultPayload.fileName,
            groupId: resultPayload.groupId != null ? String(resultPayload.groupId) : undefined,
            fileSize: resultPayload.fileSize,
            contentType: resultPayload.contentType,
        };

        return uploadResult;
    };

    const downloadFile = async (params: DownloadFileParams): Promise<DownloadFileResult> => {
        const endpoint = `/api/iso/isoCmsCommon/DownloadFile`;

        console.log('📦 [downloadFile] 요청 시작:', {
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

        console.log('✅ [downloadFile] 응답 수신 (blob):', {
            contentType: response.headers?.['content-type'],
            contentDisposition: response.headers?.['content-disposition'],
        });

        const disposition = response.headers?.['content-disposition'] as string | undefined;
        let fileName: string | undefined;
        if (disposition) {
            // filename*=UTF-8''파일명.ext 형식 처리
            const match = disposition.match(/filename\*=UTF-8''(.+)|filename="([^"]+)"/);
            if (match) {
                fileName = decodeURIComponent(match[1] || match[2]);
            }
        }

        return {
            blob: response.data,
            fileName,
        };
    };

    // 위원회 목록 조회
    const getCommitteeList = async (params: {
        cmtType: string; // 필수 파라미터
        searchKeyword?: string;
        searchValue1?: string;
        specializedCommittee?: string;
        page?: number;
        size?: number;
    }): Promise<CommitteeListResult> => {
        // CORS 문제 해결을 위해 Next.js 프록시 사용
        // /api/iso/isoCmsCommon/GetCommitteeList → http://211.253.241.175:8050/api/v1/ISO/cms/isoCmsCommon/GetCommitteeList
        const endpoint = `/api/iso/isoCmsCommon/GetCommitteeList`;

        console.log('👥 [getCommitteeList] 요청 시작:', {
            endpoint,
            params,
        });

        // cmtType은 필수 파라미터
        if (!params.cmtType) {
            throw new Error('cmtType은 필수 파라미터입니다.');
        }

        const cleanParams: any = {
            cmtType: params.cmtType, // 필수 파라미터
            page: params.page ?? 0,
            size: params.size ?? 10,
        };

        if (params.searchKeyword) {
            cleanParams.searchKeyword = params.searchKeyword;
        }

        if (params.searchValue1) {
            cleanParams.searchValue1 = params.searchValue1;
        }

        if (params.specializedCommittee) {
            cleanParams.specializedCommittee = params.specializedCommittee;
        }

        const response = await axios.get(endpoint, {
            params: cleanParams,
        });

        console.log('✅ [getCommitteeList] 응답 받음:', response.data);

        const data = response.data;

        // 응답 구조에 따라 처리
        if (data.status === 200 && data.result) {
            const { result } = data;

            // result가 배열인 경우
            if (Array.isArray(result)) {
                return {
                    list: result as CommitteeSummary[],
                    totalElements: result.length,
                };
            }

            // result에 list 필드가 있는 경우
            if (result.list && Array.isArray(result.list)) {
                return {
                    list: result.list as CommitteeSummary[],
                    totalElements: result.totalElements ?? result.list.length,
                };
            }

            // result에 overviewList가 있는 경우
            const overviewList = result?.overviewList;
            if (overviewList?.content && Array.isArray(overviewList.content)) {
                return {
                    list: overviewList.content as CommitteeSummary[],
                    totalElements: overviewList.totalElements ?? overviewList.content.length,
                };
            }
        }

        // 응답이 배열인 경우 (직접 배열로 반환되는 경우)
        if (Array.isArray(data)) {
            return {
                list: data as CommitteeSummary[],
                totalElements: data.length,
            };
        }

        return {
            list: [],
            totalElements: 0,
        };
    };

    return useMemo(() => ({
        insertDownloadReason,
        getFileList,
        uploadFile,
        getCommitteeList,
        downloadFile,
    }), []);
};
