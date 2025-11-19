'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useIseMentoringManagementApi, PlanInfo, GetPlanListParams } from '../api/mentoringManagement';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

export interface SearchType {
    searchValue: string;
    fieldType: string;
    targetStandardizationOrg: string;
    mentoringType: string;
    sortCount: string;
    sortType: string;
    sortOption: string;
}

const DEFAULT_SEARCH_STATE: SearchType = {
    searchValue: '',
    fieldType: '선택',
    targetStandardizationOrg: '선택',
    mentoringType: '선택',
    sortCount: '10개',
    sortType: '등록일시',
    sortOption: '내림차순',
};

const buildPlanListParams = (filters: SearchType, page: number): GetPlanListParams => {
    const parsedSize = parseInt(filters.sortCount.replace('개', ''), 10);
    const size = Number.isNaN(parsedSize) ? 10 : parsedSize;

    let orderColumn: 'MTOR_NM' | 'REG_DD' = 'REG_DD';
    if (filters.sortType === '성명') {
        orderColumn = 'MTOR_NM';
    }

    const orderDirection: 'DESC' | 'ASC' = filters.sortOption === '내림차순' ? 'DESC' : 'ASC';

    const params: GetPlanListParams = {
        searchCond: filters.fieldType !== '선택' ? 'ACTAREA' : undefined,
        searchText: filters.searchValue || undefined,
        searchGrp: filters.mentoringType !== '선택' ? '26' : undefined,
        searchCd: filters.mentoringType !== '선택' ? filters.mentoringType : undefined,
        searchStndOrg: filters.targetStandardizationOrg !== '선택' ? filters.targetStandardizationOrg : undefined,
        orderColumn,
        orderDirection,
        page: Math.max(page - 1, 0),
        size,
    };

    return params;
};

const extractPlanSeqFromRowKey = (rowKey: string) => {
    if (!rowKey) return NaN;
    const [seq] = rowKey.split('__');
    const parsed = Number(seq);
    return Number.isNaN(parsed) ? NaN : parsed;
};

const deduplicatePlanList = (list: PlanInfo[]) => {
    const map = new Map<number | string, PlanInfo>();

    list.forEach((item, index) => {
        const key = item.mtrgPlanSeq ?? `idx-${index}`;
        map.set(key, item);
    });

    return Array.from(map.values());
};

const MentoringPlan = () => {
    const [searchState, setSearchState] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });
    const [appliedFilters, setAppliedFilters] = useState<SearchType>({ ...DEFAULT_SEARCH_STATE });
    const desiredPageRef = useRef<number | null>(null);
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [planList, setPlanList] = useState<PlanInfo[]>([]);
    const [totalCount, setTotalCount] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();
    const { getPlanList, updatePlanList } = useIseMentoringManagementApi();
    const insertRejectReasonMutation = useInsertRejectReason();

    const isSuccessResponse = (message?: string) => {
        if (!message) return true;
        return message.includes('성공') || message.includes('완료') || message.includes('성공적으로');
    };

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.MENTORING.PLAN}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSaveReject = async () => {
        if (!rejectReason.trim()) {
            alert('반려 사유를 입력해주세요.');
            return;
        }
        
        if (selectedRows.length === 0) {
            alert('선택된 항목이 없습니다.');
            return;
        }
        
        const isConfirmed = window.confirm('저장 하시겠습니까?');
        if (isConfirmed) {
            try {
                // 반려 사유 저장 (반려 사유 API만 호출, 상태 변경은 API에서 처리)
                const planSeq = extractPlanSeqFromRowKey(selectedRows[0]);

                if (Number.isNaN(planSeq)) {
                    console.error('잘못된 선택 행 식별자:', selectedRows[0]);
                    alert('선택된 항목 정보를 확인할 수 없습니다.');
                    return;
                }

                await insertRejectReasonMutation.mutateAsync({
                    targetKey: String(planSeq), // 반려는 1건만 가능
                    rejectReason: rejectReason,
                    menuId: 'MENTORING_PLAN',
                    targetTable: 'ISE_TB_MTRG_PLAN',
                    stuBefore: '01',
                    stuAfter: '03', // 03: 반려
                });

                const result = await updatePlanList({
                    updatePlanList: [{
                        mtrgPlanSeq: planSeq,
                        stu: '03',
                    }],
                });
                
                const success = isSuccessResponse(result?.resultMsg);

                if (success) {
                    setIsModalOpen(false);
                    setSelectedRows([]);
                    setRejectReason('');
                    refetchPlanList();
                    return;
                }

                alert(result?.resultMsg || '반려 처리에 실패했습니다.');
            } catch (error) {
                console.error('반려 처리 실패:', error);
                alert('반려 처리에 실패했습니다.');
            }
        }
        return;
    };

    // 데이터 로드 함수
    const fetchPlanList = useCallback(async (page: number, filters: SearchType) => {
        setIsLoading(true);
        try {
            const params = buildPlanListParams(filters, page);
            console.log('🔍 [MentoringPlan] API 호출 파라미터:', params);
            console.log('🔍 [MentoringPlan] API 호출 URL: /api/v1/ISE/cms/mentoringMng/planMng/GetPlanList');
            
            const response = await getPlanList(params);
            
            console.log('✅ [MentoringPlan] API 응답 데이터:', response);
            console.log('✅ [MentoringPlan] 첫 번째 데이터:', response.content[0]);

            const dedupedContent = deduplicatePlanList(response.content);
            
            setPlanList(dedupedContent);
            setTotalCount(response.totalElements);
            setTotalPages(response.totalPages);
            setSelectedRows([]);
        } catch (error) {
            console.error('❌ [MentoringPlan] 계획 목록 조회 실패:', error);
            alert('데이터를 불러오는데 실패했습니다.');
        } finally {
            setIsLoading(false);
        }
    }, [getPlanList]);

    const refetchPlanList = useCallback(() => {
        fetchPlanList(currentPage, appliedFilters);
    }, [appliedFilters, currentPage, fetchPlanList]);

    // 페이지 로드 및 검색 조건 변경시 데이터 로드
    useEffect(() => {
        const targetPage = desiredPageRef.current ?? currentPage;

        if (desiredPageRef.current !== null && currentPage !== desiredPageRef.current) {
            return;
        }

        fetchPlanList(targetPage, appliedFilters);
        desiredPageRef.current = null;
    }, [appliedFilters, currentPage, fetchPlanList]);

    // 검색 실행
    const onSubmit = () => {
        const nextFilters = { ...searchState };
        setAppliedFilters(nextFilters);
        desiredPageRef.current = 1;

        if (currentPage !== 1) {
            router.push(`${ISE.MENTORING.PLAN}?page=1`);
        }
    };

    return (
        <>
            <Title>멘토링 계획 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                planList={planList}
                totalCount={totalCount} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
                handleRowSelect={handleRowSelect}
                isLoading={isLoading}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={planList.length}
                totalCount={totalCount}
                totalPages={totalPages}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setIsModalOpen={setIsModalOpen}
                refetchData={refetchPlanList}
            />
            <ReasonInputModal 
                isOpen={isModalOpen} 
                onClose={() => {
                    setIsModalOpen(false);
                    setRejectReason('');
                }} 
                onSave={onSaveReject}
                reason={rejectReason}
                onReasonChange={setRejectReason}
            />
        </>
    );
};

export default MentoringPlan;
