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
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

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

    const onSaveReject = async () => {
        try {
            // 1. 반려 사유 저장
            await insertRejectReasonMutation.mutateAsync({
                targetKey: selectedRows[0], // 반려는 1건만 가능
                rejectReason: rejectReason,
                menuId: 'PERFORMANCE_RECORDS',
                targetTable: 'ISE_TB_ACT_CARR_CMAN_APT_RELT',
                stuBefore: '01',
                stuAfter: '03',
            });

            // 2. 상태 업데이트
            await updateMutation.mutateAsync({
                updateList: selectedRows.map((seq) => ({
                    stu: '03', // 반려
                    seq: parseInt(seq),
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
            />
            <ModalLayout title="반려 사유 입력" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <ReasonInputModal 
                    isOpen={isModalOpen} 
                    onClose={() => setIsModalOpen(false)} 
                    onSave={onSaveReject}
                    reason={rejectReason}
                    onReasonChange={setRejectReason}
                />
            </ModalLayout>
        </>
    );
};

export default PerformanceRecords;
