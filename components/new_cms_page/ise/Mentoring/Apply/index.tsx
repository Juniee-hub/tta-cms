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
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';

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
    const { toast } = useToast();
    const queryClient = useQueryClient();

    // API 호출
    const { data: applyListData, isLoading, refetch } = useGetApplyList({
        ...searchState,
        page: currentPage - 1, // 0-based index
    });

    const insertRejectReasonMutation = useInsertRejectReason();
    const updateMutation = useUpdateApplyList();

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

    const isMutationSuccess = (message?: string) => {
        if (!message) {
            return true;
        }

        const normalized = message.replace(/\s+/g, '').toLowerCase();
        const failureKeywords = ['실패', '오류', '에러', 'error', 'fail', '불가', '권한'];
        if (failureKeywords.some((keyword) => normalized.includes(keyword))) {
            return false;
        }

        const successKeywords = ['성공', '완료', '정상', '처리'];
        return successKeywords.some((keyword) => normalized.includes(keyword));
    };

    const handleMutationResult = (resultMsg?: string, fallbackMessage?: string) => {
        const isSuccess = isMutationSuccess(resultMsg);

        toast({
            title: isSuccess ? '성공' : '실패',
            description: resultMsg || fallbackMessage || '요청을 처리했습니다.',
            variant: isSuccess ? 'default' : 'destructive',
        });

        return Boolean(isSuccess);
    };

    const invalidateQueries = () => {
        queryClient.invalidateQueries({ queryKey: ['mentoringApplyList'] });
    };

    const onSaveReject = async () => {
        if (selectedRows.length === 0) {
            toast({
                title: '안내',
                description: '선택된 항목이 없습니다.',
            });
            return;
        }

        if (selectedRows.length !== 1) {
            toast({
                title: '안내',
                description: '반려는 한 건씩만 가능합니다.',
                variant: 'destructive',
            });
            return;
        }

        if (!rejectReason.trim()) {
            toast({
                title: '오류',
                description: '반려 사유를 입력해주세요.',
                variant: 'destructive',
            });
            return;
        }

        const confirmed = window.confirm('반려하시겠습니까?');
        if (!confirmed) {
            return;
        }

        try {
            await insertRejectReasonMutation.mutateAsync({
                targetKey: selectedRows[0],
                rejectReason: rejectReason.trim(),
                menuId: 'MENTORING_APPLY',
                targetTable: 'ISE_TB_MTRG_REQ',
                stuBefore: '01',
                stuAfter: '04',
            });

            const result = await updateMutation.mutateAsync({
                updateApplyList: selectedRows.map((seq) => ({
                    stu: '04',
                    mtrgReqSeq: seq,
                    apprDd: null,
                })),
            });

            if (handleMutationResult(result.resultMsg, '반려 처리가 완료되었습니다.')) {
                setIsModalOpen(false);
                setSelectedRows([]);
                setRejectReason('');
                invalidateQueries();
                await refetch();
            }
        } catch (error) {
            console.error('반려 실패:', error);
            toast({
                title: '오류',
                description: '반려 처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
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
                refetch={refetch}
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
