'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useIseMentoringManagementApi, PlanInfo } from '../api/mentoringManagement';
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

const MentoringPlan = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
        fieldType: '선택',
        targetStandardizationOrg: '선택',
        mentoringType: '선택',
        sortCount: '10개',
        sortType: '등록일시',
        sortOption: '내림차순',
    });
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
                await insertRejectReasonMutation.mutateAsync({
                    targetKey: selectedRows[0], // 반려는 1건만 가능
                    rejectReason: rejectReason,
                    menuId: 'MENTORING_PLAN',
                    targetTable: 'ISE_TB_MTRG_PLAN',
                    stuBefore: '01',
                    stuAfter: '03', // 03: 반려
                });
                
                alert('반려되었습니다.');
                setIsModalOpen(false);
                setSelectedRows([]);
                setRejectReason('');
                fetchPlanList();
            } catch (error) {
                console.error('반려 처리 실패:', error);
                alert('반려 처리에 실패했습니다.');
            }
        }
        return;
    };

    // API 파라미터 매핑 함수
    const mapSearchStateToApiParams = () => {
        const pageSize = parseInt(searchState.sortCount.replace('개', ''));
        
        // 정렬 컬럼 매핑
        let orderColumn: 'MTOR_NM' | 'REG_DD' = 'REG_DD';
        if (searchState.sortType === '성명') {
            orderColumn = 'MTOR_NM';
        }
        
        // 정렬 방향 매핑
        const orderDirection: 'DESC' | 'ASC' = searchState.sortOption === '내림차순' ? 'DESC' : 'ASC';
        
        // 검색 조건 매핑
        const searchCond: 'MTOR_NM' | 'MTRG_DET_AREA' | 'ACTAREA' | 'NULL' | undefined = 
            searchState.fieldType !== '선택' ? 'ACTAREA' as const : undefined;
        
        return {
            searchCond,
            searchText: searchState.searchValue || undefined,
            searchGrp: searchState.mentoringType !== '선택' ? '26' : undefined,
            searchCd: searchState.mentoringType !== '선택' ? searchState.mentoringType : undefined,
            searchStndOrg: searchState.targetStandardizationOrg !== '선택' ? searchState.targetStandardizationOrg : undefined,
            orderColumn,
            orderDirection,
            page: currentPage - 1,
            size: pageSize,
        };
    };

    // 데이터 로드 함수
    const fetchPlanList = async () => {
        setIsLoading(true);
        try {
            const params = mapSearchStateToApiParams();
            console.log('🔍 [MentoringPlan] API 호출 파라미터:', params);
            console.log('🔍 [MentoringPlan] API 호출 URL: /api/v1/ISE/cms/mentoringMng/planMng/GetPlanList');
            
            const response = await getPlanList(params);
            
            console.log('✅ [MentoringPlan] API 응답 데이터:', response);
            console.log('✅ [MentoringPlan] 첫 번째 데이터:', response.content[0]);
            
            setPlanList(response.content);
            setTotalCount(response.totalElements);
            setTotalPages(response.totalPages);
        } catch (error) {
            console.error('❌ [MentoringPlan] 계획 목록 조회 실패:', error);
            alert('데이터를 불러오는데 실패했습니다.');
        } finally {
            setIsLoading(false);
        }
    };

    // 페이지 로드 및 검색 조건 변경시 데이터 로드
    useEffect(() => {
        fetchPlanList();
    }, [currentPage]);

    // 검색 실행
    const onSubmit = () => {
        router.push(`${ISE.MENTORING.PLAN}?page=1`);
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
                refetchData={fetchPlanList}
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
