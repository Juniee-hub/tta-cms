'use client';

import { useState, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useGetMandatoryPerformanceList, useUpdateMandatoryPerformanceList } from '../hooks/useExpertActivitiesQueries';
import type { MandatoryPerformanceInfo } from '../api/expertActivities';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';

export interface SearchType {
    stndOrgFileter?: string;        // 표준화 기구 필터 (01:공식, 02:사실, 03:기타)
    metgNm?: string;                // 회의명
    nm?: string;                    // 이름
    orderBy?: string;               // 정렬 컬럼 (METG_NM, NM)
    orderDir?: 'ASC' | 'DESC';      // 정렬 방향
    size?: number;                  // 페이지 크기
}

const PerformanceRecords = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        stndOrgFileter: '',
        metgNm: '',
        nm: '',
        orderBy: 'METG_NM',
        orderDir: 'DESC',
        size: 10,
    });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();

    // API 호출 - React Query가 자동으로 searchState와 currentPage 변경시 refetch
    const { data: performanceListData, isLoading, refetch } = useGetMandatoryPerformanceList({
        ...searchState,
        page: currentPage - 1, // 0-based index
    });

    const updateMutation = useUpdateMandatoryPerformanceList();
    const insertRejectReasonMutation = useInsertRejectReason();
    const { toast } = useToast();
    const queryClient = useQueryClient();

    const handleSearchChange = useCallback((key: keyof SearchType, value: string | number) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    }, []);

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.PERFORMANCE_RECORDS}?page=${pageNumber}`);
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

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setRejectReason('');
    };

    const onSaveReject = async () => {
        if (!rejectReason.trim()) {
            toast({
                title: '오류',
                description: '반려 사유를 입력해주세요.',
                variant: 'destructive',
            });
            return;
        }

        if (selectedRows.length === 0) {
            toast({
                title: '안내',
                description: '선택된 항목이 없습니다.',
            });
            return;
        }

        const selectedItem = performanceListData?.content.find(
            (item: MandatoryPerformanceInfo) => item.seq === Number(selectedRows[0])
        );

        if (!selectedItem) {
            toast({
                title: '오류',
                description: '선택한 항목 정보를 찾을 수 없습니다.',
                variant: 'destructive',
            });
            return;
        }

        try {
            await insertRejectReasonMutation.mutateAsync({
                targetKey: selectedRows[0],
                rejectReason: rejectReason.trim(),
                menuId: 'PERFORMANCE_RECORDS',
                targetTable: 'ISE_TB_ACT_CARR_CMAN_APT_RELT',
                stuBefore: selectedItem.stu,
                stuAfter: '03',
            });

            const result = await updateMutation.mutateAsync({
                updateList: selectedRows.map((seq) => ({
                    stu: '03',
                    seq: Number(seq),
                    apprDd: null,
                })),
            });

            if (handleMutationResult(result.resultMsg, '반려 처리가 완료되었습니다.')) {
                handleCloseModal();
                setSelectedRows([]);
                queryClient.invalidateQueries({ queryKey: ['mandatoryPerformanceList'] });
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
        // React Query가 자동으로 refetch하므로 명시적 호출 불필요
    };

    const totalCount = performanceListData?.totalElements || 0;

    return (
        <>
            <Title>수임실적</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                data={performanceListData?.content || []}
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
                totalCount={performanceListData?.totalPages || 0}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setIsModalOpen={setIsModalOpen}
                onRefetch={() => refetch()}
            />
            <ModalLayout title="반려 사유 입력" isOpen={isModalOpen} onClose={handleCloseModal}>
                <ReasonInputModal 
                    isOpen={isModalOpen} 
                    onClose={handleCloseModal} 
                    onSave={onSaveReject}
                    reason={rejectReason}
                    onReasonChange={setRejectReason}
                />
            </ModalLayout>
        </>
    );
};

export default PerformanceRecords;
