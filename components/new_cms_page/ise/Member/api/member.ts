'use client';

import axios from '@/lib/axios';

/**
 * ISE CMS 회원관리 API
 * 
 * 관리자 목록 조회, 전문가 목록/상세/이력 조회, 전문가 목록 수정 및 엑셀 다운로드
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

/**
 * 관리자 목록 조회 파라미터
 */
export interface GetAdminListParams {
    searchValue?: string;
    searchCode?: string;
    searchKeyword?: string;
    sortColumn?: string;
    sortOrder?: string;
    page?: number;
    size?: number;
}

/**
 * 관리자 정보
 */
export interface AdminInfo {
    rowNum: string;              // 행 번호
    loginId: string;             // 로그인 ID
    name: string;                // 이름
    telephoneHead: string;       // 전화번호 앞자리
    telephoneMid: string;        // 전화번호 중간자리
    telephoneTail: string;       // 전화번호 뒷자리
    department: string;          // 부서
    authId: number;              // 권한 ID
    createdDate: string;         // 등록일시
    authName: string;            // 권한명(역할)
    [key: string]: any;
}

/**
 * 관리자 목록 조회 응답
 */
export interface GetAdminListResponse {
    status: number;
    result: {
        adminList: {
            content: AdminInfo[];
            pageable: Pageable;
            totalElements: number;
            totalPages: number;
            last: boolean;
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

/**
 * 전문가 목록 조회 파라미터
 */
export interface GetCMSExpertListParams {
    searchValue?: string;
    searchCode?: string;
    searchKeyword?: string;
    sortColumn?: string;
    sortOrder?: string;
    page?: number;
    size?: number;
    stu?: string;
    regNm?: string;
}

/**
 * 전문가 정보
 */
export interface CMSExpertInfo {
    expSeq: number;           // 전문가 시퀀스 (ID)
    nm: string;               // 이름
    pstn: string;             // 직급/직위
    unit: string;             // 소속
    unitOrgCd: string;        // 소속기관 구분
    detActArea: string;       // 세부활동분야
    eml: string;              // 이메일
    stu: string;              // 상태 (01, 02, 03 등)
    regDd: string;            // 등록일
    apprDd: string | null;    // 승인일
    regNm: string;            // 전문가 구분 (전문가, 명장, 준명장)
}

/**
 * 페이징 정보
 */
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

/**
 * 전문가 목록 조회 응답
 */
export interface GetCMSExpertListResponse {
    status: number;
    result: {
        cmsExpertList: {
            content: CMSExpertInfo[];
            pageable: Pageable;
            totalElements: number;
            totalPages: number;
            last: boolean;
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

/**
 * 전문가 상세 조회 파라미터
 */
export interface GetCMSExpertDetailParams {
    expSeq: number;
}

/**
 * 이력 정보
 */
export interface ResumeInfo {
    seq: number;              // 시퀀스
    year: string;             // 연도
    scho: string;             // 학교/기관
    degr: string;             // 학위/직급
    majrBusi: string;         // 전공/업무
    expSeq: number;           // 전문가 시퀀스
}

/**
 * 전문가 상세 정보
 */
export interface CMSExpertDetail {
    expSeq: number;                    // 전문가 시퀀스
    frmSeq: number;                    // 서식 시퀀스
    nm: string;                        // 성명
    pstn: string;                      // 직위
    rank: string;                      // 직급
    eml: string;                       // 이메일
    telNum: string;                    // 전화번호
    cellNum: string;                   // 핸드폰번호
    unit: string;                      // 소속
    unitOrgCd: string;                 // 소속기관 구분
    actStndOrg: string;                // 활동표준화기구
    detActArea: string;                // 세부활동분야
    reqDd: string;                     // 신청일자
    reqNmSign: string;                 // 신청성명_사인
    extrDate1: string | null;          // 추가날짜1
    extrDate2: string | null;          // 추가날짜2
    extrDate3: string | null;          // 추가날짜3
    extrText1: string;                 // 추가텍스트1
    extrText2: string;                 // 추가텍스트2
    extrText3: string;                 // 추가텍스트3
    extrText4: string;                 // 추가텍스트4
    extrText5: string;                 // 추가텍스트5
    extrTextarea1: string;             // 추가텍스트영역1
    extrTextarea2: string;             // 추가텍스트영역2
    extrTextarea3: string;             // 추가텍스트영역3
    regDd: string;                     // 등록일
    regNm: string;                     // 등록이름
    uptDd: string;                     // 수정일
    uptNm: string;                     // 수정이름
    apprDd: string | null;             // 승인일
    userId: string;                    // 유저 ID
    stu: string;                       // 상태
    delYn: string;                     // 삭제유무
    fileId: number;                    // 파일 ID
    resumeList: ResumeInfo[];          // 이력 목록
}

/**
 * 전문가 상세 조회 응답
 */
export interface GetCMSExpertDetailResponse {
    status?: number;
    result?: CMSExpertDetail;
    // 또는 직접 CMSExpertDetail 반환할 수도 있음
    expSeq?: number;
    frmSeq?: number;
    nm?: string;
    [key: string]: any;
}

/**
 * 전문가 이력 목록 조회 파라미터
 */
export interface GetCMSExpertHistoryListParams {
    expertId: string;
    page?: number;
    size?: number;
}

/**
 * 전문가 이력 정보
 */
export interface CMSExpertHistory {
    historyId: string;
    expertId: string;
    historyType: string;
    historyContent: string;
    historyDate: string;
    regDate: string;
}

/**
 * 전문가 이력 목록 조회 응답
 */
export interface GetCMSExpertHistoryListResponse {
    status: number;
    result: {
        histories: CMSExpertHistory[];
        totalCount: number;
        totalPages: number;
        currentPage: number;
    };
}

/**
 * 전문가 목록 수정 요청 아이템 (배치 처리용)
 */
export interface UpdateCMSExpertListItem {
    expSeq: number;
    stu?: string;
    rejectReason?: string;
    regNm?: string;
    [key: string]: unknown;
}

/**
 * 전문가 목록 수정 파라미터
 */
export interface UpdateCMSExpertListParams {
    expertId?: string;
    expertName?: string;
    expertEmail?: string;
    expertPhone?: string;
    expertMobile?: string;
    expertOrg?: string;
    expertDept?: string;
    expertPosition?: string;
    expertField?: string;
    expertStatus?: string;
    expertType?: string;  // 전문가 구분 (전문가, 명장, 준명장) - regNm 필드
    expertAddr?: string;
    expertAddrDetail?: string;
    expertZipCode?: string;
    updateCMSExpertList?: UpdateCMSExpertListItem[];
}

/**
 * 전문가 목록 수정 응답
 */
export interface UpdateCMSExpertListResponse {
    status: number;
    result: {
        resultMsg: string;
        expertId: string;
    };
}

/**
 * 전문가 목록 엑셀 다운로드 파라미터
 */
export interface DownExcelCMSExpertListParams {
    searchValue?: string;
    searchCode?: string;
    sortColumn?: string;
    sortOrder?: string;
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * ISE CMS 회원관리 API Hook
 */
export const useIseMemberApi = () => {
    const BASE_URL = `${process.env.NEXT_PUBLIC_ISE_API_URL || ''}/api/v1/ISE/cms/memberManage`;

    /**
     * 관리자 목록 조회
     * GET /api/v1/ISE/cms/memberManage/GetAdminList
     */
    const getAdminList = async (params?: GetAdminListParams) => {
        const endpoint = `${BASE_URL}/GetAdminList`;

        console.log('👨‍💼 [getAdminList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetAdminListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getAdminList] 응답 받음:', response.data);

        // Swagger 응답 구조에 맞게 변환 (adminList 또는 cmsAdminList일 수 있음)
        const adminList = response.data.result.adminList || (response.data.result as any).cmsAdminList;
        
        if (adminList) {
            return {
                admins: adminList.content,
                totalCount: adminList.totalElements,
                totalPages: adminList.totalPages,
                currentPage: adminList.number,
            };
        }
        
        // 기본값 반환
        return {
            admins: [],
            totalCount: 0,
            totalPages: 0,
            currentPage: 0,
        };
    };

    /**
     * 전문가 목록 조회
     * GET /api/v1/ISE/cms/memberManage/GetCMSExpertList
     */
    const getCMSExpertList = async (params?: GetCMSExpertListParams) => {
        const endpoint = `${BASE_URL}/GetCMSExpertList`;
    
        console.log('👥 [getCMSExpertList] 요청 시작:', {
            endpoint,
            params,
            fullURL: `${endpoint}?${new URLSearchParams(params as any).toString()}`
        });
    
        const response = await axios.get<GetCMSExpertListResponse>(endpoint, {
            params,
        });
    
        console.log('✅ [getCMSExpertList] 응답 받음:', response.data);
        console.log('📊 전문가 목록 데이터:', {
            totalElements: response.data.result.cmsExpertList.totalElements,
            contentLength: response.data.result.cmsExpertList.content.length,
            content: response.data.result.cmsExpertList.content
        });
    
        // Swagger 응답 구조에 맞게 변환
        const cmsExpertList = response.data.result.cmsExpertList;
        return {
            experts: cmsExpertList.content,
            totalCount: cmsExpertList.totalElements,
            totalPages: cmsExpertList.totalPages,
            currentPage: cmsExpertList.number,
        };
    };

    /**
     * 전문가 상세 조회
     * GET /api/v1/ISE/cms/memberManage/GetCMSExpertDetail
     */

    const getCMSExpertDetail = async (params: GetCMSExpertDetailParams): Promise<CMSExpertDetail> => {
        const baseUrl = process.env.NEXT_PUBLIC_ISE_API_URL || '';
        const expSeqNumber = Number(params.expSeq);
        
        // 직접 fetch 사용
        const endpoint = `${baseUrl}/api/v1/ISE/cms/memberManage/GetCMSExpertDetail?expSeq=${expSeqNumber}`;

        console.log('🔍 [getCMSExpertDetail] 요청 시작:', {
            endpoint,
            expSeq: expSeqNumber,
            expSeqType: typeof expSeqNumber,
        });

        try {
            const response = await fetch(endpoint, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('❌ API 에러:', errorText);
                throw new Error(`API 요청 실패: ${response.status}`);
            }

            const data = await response.json();
            console.log('✅ [getCMSExpertDetail] 응답 받음:', data);

            // API가 직접 데이터를 반환하는 경우와 result로 감싸진 경우 모두 처리
            if (data.result) {
                return data.result;
            }
            
            // 직접 반환하는 경우
            if (data.expSeq !== undefined) {
                return data as CMSExpertDetail;
            }

            throw new Error('Invalid response structure');
        } catch (error) {
            console.error('❌ getCMSExpertDetail 에러:', error);
            throw error;
        }
    };

    /**
     * 전문가 이력 목록 조회
     * GET /api/v1/ISE/cms/memberManage/GetCMSExpertHistoryList
     */
    const getCMSExpertHistoryList = async (params: GetCMSExpertHistoryListParams): Promise<GetCMSExpertHistoryListResponse['result']> => {
        const endpoint = `${BASE_URL}/GetCMSExpertHistoryList`;

        console.log('📋 [getCMSExpertHistoryList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get<GetCMSExpertHistoryListResponse>(endpoint, {
            params,
        });

        console.log('✅ [getCMSExpertHistoryList] 응답 받음:', response.data);

        return response.data.result;
    };

    /**
     * 전문가 목록 수정
     * PUT /api/v1/ISE/cms/memberManage/UpdateCMSExpertList
     */
    const updateCMSExpertList = async (params: UpdateCMSExpertListParams): Promise<UpdateCMSExpertListResponse['result']> => {
        const endpoint = `${BASE_URL}/UpdateCMSExpertList`;

        console.log('✏️ [updateCMSExpertList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.put<UpdateCMSExpertListResponse>(endpoint, params);

        console.log('✅ [updateCMSExpertList] 응답 받음:', response.data);

        // resultMsg에 "실패"가 포함되어 있으면 에러로 처리
        const result = response.data.result;
        if (result.resultMsg && result.resultMsg.includes('실패')) {
            throw new Error(result.resultMsg);
        }

        return result;
    };

    /**
     * 전문가 목록 엑셀 다운로드
     * GET /api/v1/ISE/cms/memberManage/DownExcelCMSExpertList
     */
    const downExcelCMSExpertList = async (params?: DownExcelCMSExpertListParams): Promise<Blob> => {
        const endpoint = `${BASE_URL}/DownExcelCMSExpertList`;

        console.log('📥 [downExcelCMSExpertList] 요청 시작:', {
            endpoint,
            params,
        });

        const response = await axios.get(endpoint, {
            params,
            responseType: 'blob',
            headers: {
                'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            },
        });

        console.log('✅ [downExcelCMSExpertList] 응답 받음:', {
            contentType: response.headers['content-type'],
            size: response.data.size,
        });

        return response.data;
    };

    return {
        getAdminList,
        getCMSExpertList,
        getCMSExpertDetail,
        getCMSExpertHistoryList,
        updateCMSExpertList,
        downExcelCMSExpertList,
    };
};



