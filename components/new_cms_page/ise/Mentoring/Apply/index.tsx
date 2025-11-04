'use client';

import { useState, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useGetApplyList, useUpdateApplyList } from '../hooks';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

export interface SearchType {
    searchCond?: string;            // 검색 조건 (NM, DET_AREA, ACTAREA, NULL)
    searchText?: string;            // 검색어
    searchGrp?: string;             // 코드 그룹 검색 (26: 멘토링 구분, 27: 대분류)
    searchCd?: string;              // 코드값 필터
    orderColumn?: string;           // 정렬 컬럼 (NM, REG_DD)
    orderDirection?: 'ASC' | 'DESC'; // 정렬 방향
    searchStndOrg?: string;         // 표준화 기구 검색
    size?: number;                  // 페이지 크기
}

const MentoringApply = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchCond: 'NM',
        searchText: '',
        searchGrp: '26',
        searchCd: '',
        orderColumn: 'NM', // REG_DD 대신 NM 사용 (SQL 에러 회피)
        orderDirection: 'DESC',
        searchStndOrg: '',
        size: 10,
    });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();

    // API 호출
    const { data: applyListData, isLoading, refetch } = useGetApplyList({
        ...searchState,
        page: currentPage - 1, // 0-based index
    });

    const updateMutation = useUpdateApplyList();
    const insertRejectReasonMutation = useInsertRejectReason();

    const handleSearchChange = useCallback((key: keyof SearchType, value: string | number) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    }, []);

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.MENTORING.APPLY}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSaveReject = async () => {
        try {
            // 1. 반려 사유 저장
            await insertRejectReasonMutation.mutateAsync({
                targetKey: selectedRows[0], // 반려는 1건만 가능
                rejectReason: rejectReason,
                menuId: 'MENTORING_APPLY',
                targetTable: 'ISE_TB_MTRG_REQ',
                stuBefore: '01',
                stuAfter: '04', // 멘토링은 04가 반려
            });

            // 2. 상태 업데이트
            await updateMutation.mutateAsync({
                updateApplyList: selectedRows.map((seq) => ({
                    stu: '04', // 반려 (멘토링은 04)
                    mtrgReqSeq: seq,
                })),
            });

            alert('반려되었습니다.');
            setIsModalOpen(false);
            setSelectedRows([]);
            setRejectReason('');
            refetch();
        } catch (error) {
            console.error('반려 실패:', error);
            alert('반려에 실패했습니다.');
        }
    };

    const onSubmit = () => {
        setSelectedRows([]);
        router.push(`${ISE.MENTORING.APPLY}?page=1`);
    };

    const totalCount = applyListData?.totalElements || 0;

    return (
        <>
            <Title>멘토링 신청 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                data={applyListData?.content || []}
                isLoading={isLoading}
                totalCount={totalCount} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
                handleRowSelect={handleRowSelect}
                searchState={searchState}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={searchState.size || 10}
                totalCount={applyListData?.totalPages || 0}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setIsModalOpen={setIsModalOpen}
            />
            <ReasonInputModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onSave={onSaveReject}
                reason={rejectReason}
                onReasonChange={setRejectReason}
            />
        </>
    );
};

export default MentoringApply;
