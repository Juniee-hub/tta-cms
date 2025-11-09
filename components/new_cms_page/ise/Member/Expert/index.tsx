'use client';

import { useState, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import TabSection from './TabSection';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useGetCMSExpertList, useUpdateCMSExpertList } from '../hooks/useMemberQueries';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { message } from 'antd';

export interface SearchType {
    searchValue: string;
    sortCount: string;
    sortType: string;
    sortOption: string;
    memberType: string;
    state: string;
    type: string;
}

export type TapType = '전체' | '전문가' | '명장' | '준명장';

const DEFAULT_SEARCH_STATE: SearchType = {
    searchValue: '',
    sortCount: '10개',
    sortType: '이름',
    sortOption: '내림차순',
    memberType: '전체',
    state: '상태',
    type: '전체',
};

const ExpertManagement = () => {
    const [currentTap, setCurrentTap] = useState<TapType>('전체');
    const [searchState, setSearchState] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });
    const [appliedSearchState, setAppliedSearchState] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const pageSize = parseInt(appliedSearchState.sortCount) || 10;
    const router = useRouter();
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const [messageApi, contextHolder] = message.useMessage();

    const updateCMSExpertListMutation = useUpdateCMSExpertList();
    const insertRejectReasonMutation = useInsertRejectReason();

    // 정렬 컬럼 매핑
    const getSortColumn = (sortType: string) => {
        const columnMap: Record<string, string> = {
            '이름': 'NM',
            '직급': 'PSTN',
            '소속': 'UNIT',
            '등록일': 'REG_DD',
        };
        return columnMap[sortType] || 'NM';
    };

    // 검색 코드/키워드 매핑 (백엔드 환경별 호환)
    const getSearchCode = (type: string) => {
        const searchCodeMap: Record<string, string | undefined> = {
            '전체': undefined,
            '이름': '01',
            '소속': '02',
            '이메일': '03',
        };
        return searchCodeMap[type];
    };

    const getSearchKeyword = (type: string) => {
        const searchKeywordMap: Record<string, string | undefined> = {
            '전체': undefined,
            '이름': 'NM',
            '소속': 'UNIT',
            '이메일': 'EML',
        };
        return searchKeywordMap[type];
    };

    // 상태 코드 매핑
    const getStatusCode = (state: string) => {
        const statusMap: Record<string, string> = {
            '신청': '01',
            '승인': '02',
            '미승인': '03',
        };
        return statusMap[state];
    };

    // API 파라미터 구성
    const apiParams = useMemo(() => {
        const params: any = {
            page: currentPage - 1,
            size: pageSize,
            sortColumn: getSortColumn(appliedSearchState.sortType),
            sortOrder: appliedSearchState.sortOption === '내림차순' ? 'DESC' : 'ASC',
        };
    
        // 검색어가 있을 때
        const trimmedSearchValue = appliedSearchState.searchValue.trim();
        if (trimmedSearchValue) {
            params.searchValue = trimmedSearchValue;
            // 백엔드 환경별 호환성을 위해 필요 시 searchKeyword와 searchCode 전달
            const searchKeyword = getSearchKeyword(appliedSearchState.type);
            const searchCode = getSearchCode(appliedSearchState.type);

            if (searchKeyword) {
                params.searchKeyword = searchKeyword;
            }

            if (searchCode) {
                params.searchCode = searchCode;
            }
        }
    
        // 상태 필터
        if (appliedSearchState.state !== '상태') {
            params.stu = getStatusCode(appliedSearchState.state);
        }
    
        // 구분 필터 (전문가, 명장, 준명장)
        if (appliedSearchState.memberType !== '전체') {
            params.regNm = appliedSearchState.memberType;
        }
    
        console.log('🔍 API 파라미터:', params);
        console.log('🔍 적용된 검색 상태:', appliedSearchState);
    
        return params;
    }, [currentPage, pageSize, appliedSearchState]);

    // 전문가 목록 조회
    const { data: expertListData, isLoading } = useGetCMSExpertList(apiParams);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams();
        params.set('page', pageNumber.toString());
        router.push(`${ISE.MEMBER.EXPERT}?${params.toString()}`);
        setSelectedRows([]);
    };

    const onSubmit = () => {
        console.log('🔍 검색 실행:', searchState);
        
        // 검색 시 첫 페이지로 이동
        const params = new URLSearchParams();
        params.set('page', '1');
        router.push(`${ISE.MEMBER.EXPERT}?${params.toString()}`);
        
        setSelectedRows([]);
        
        setAppliedSearchState({ ...searchState });
        setCurrentTap('전체');
    };

    const onSaveReject = async () => {
        try {
            // 1. 반려 사유 저장
            await insertRejectReasonMutation.mutateAsync({
                targetKey: selectedRows[0],
                rejectReason: rejectReason,
                menuId: 'MEMBER_EXPERT',
                targetTable: 'ISE_TB_EXP',
                stuBefore: '01',
                stuAfter: '03',
            });

            // 2. 상태 업데이트
            const expSeq = Number(selectedRows[0]);
            if (Number.isNaN(expSeq)) {
                throw new Error('선택한 데이터의 ID가 올바르지 않습니다.');
            }

            await updateCMSExpertListMutation.mutateAsync({
                updateCMSExpertList: [
                    {
                        expSeq,
                        stu: '03',
                    },
                ],
            });

            messageApi.success('반려되었습니다.');
            setIsRejectModalOpen(false);
            setSelectedRows([]);
            setRejectReason('');
        } catch (error: any) {
            console.error('반려 실패:', error);
            const errorMessage = error?.message || '반려에 실패했습니다.';
            messageApi.error(errorMessage);
        }
    };

    const totalCount = expertListData?.totalCount || 0;
    const experts = expertListData?.experts || [];

    console.log('📋 렌더링 데이터:', {
        totalCount,
        expertsLength: experts.length,
        experts: experts
    });
    
    return (
        <>
            {contextHolder}
            <Title>전문가 관리</Title>
            <SearchSection 
                searchState={searchState} 
                onSearchChange={handleSearchChange} 
                onSubmit={onSubmit} 
            />
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            <TableSection
                experts={experts}
                isLoading={isLoading}
                totalCount={totalCount}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                handleRowSelect={handleRowSelect}
                currentTap={currentTap}
                filters={appliedSearchState}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                totalCount={totalCount}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setIsRejectModalOpen={setIsRejectModalOpen}
            />
            <ReasonInputModal
                isOpen={isRejectModalOpen}
                onClose={() => {
                    setIsRejectModalOpen(false);
                    setRejectReason('');
                }}
                onSave={onSaveReject}
                reason={rejectReason}
                onReasonChange={setRejectReason}
            />
        </>
    );
};

export default ExpertManagement;