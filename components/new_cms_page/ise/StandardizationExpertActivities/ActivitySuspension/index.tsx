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
import { useGetActStopList, useUpdateActStopList } from '../hooks/useExpertActivitiesQueries';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

export interface SearchType {
    nm?: string;                    // 성명
    unit?: string;                  // 소속
    orderBy?: string;               // 정렬 기준 (REG_DD 등)
    orderDir?: 'ASC' | 'DESC';      // 정렬 방향
    size?: number;                  // 페이지 크기
}

const ActivitySuspension = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        nm: '',
        unit: '',
        orderBy: 'REG_DD',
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
    const { data: actStopListData, isLoading, refetch } = useGetActStopList({
        ...searchState,
        page: currentPage - 1, // 0-based index
    });

    const updateMutation = useUpdateActStopList();
    const insertRejectReasonMutation = useInsertRejectReason();

    const handleSearchChange = useCallback((key: keyof SearchType, value: string | number) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    }, []);

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_SUSPENSION}?page=${pageNumber}`);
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
                menuId: 'ACTIVITY_SUSPENSION',
                targetTable: 'ISE_TB_EXP_DROP_REQ',
                stuBefore: '01',
                stuAfter: '03',
            });

            // 2. 상태 업데이트
            await updateMutation.mutateAsync({
                actStopList: selectedRows.map((seq) => ({
                    stu: '03', // 반려
                    expDropReqSeq: seq,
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

    const totalCount = actStopListData?.totalElements || 0;

    return (
        <>
            <Title>활동중지</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                data={actStopListData?.content || []}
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
                totalCount={actStopListData?.totalPages || 0}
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

export default ActivitySuspension;
