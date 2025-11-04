'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useGetTripExpensesApplicationList, useUpdateTripExpensesApplicationList } from '../hooks/useAdditionalActivitiesQueries';
import { useToast } from '@/hooks/use-toast';

export interface SearchType {
    searchValue: string;
}

const ParticipationExpenseRequest = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const { toast } = useToast();

    // 참가경비 신청 목록 조회
    const { data: listData, isLoading } = useGetTripExpensesApplicationList({
        nm: searchState.searchValue || undefined,
        sortField: 'REG_DD',
        sortDirection: 'DESC',
        page: currentPage - 1,
        size: 20,
    });

    // 참가경비 신청 수정
    const updateMutation = useUpdateTripExpensesApplicationList();

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.PARTICIPATION_EXPENSE_REQUEST}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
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

        try {
            // TODO: 실제로는 반려 API를 호출하고 reason도 함께 전송해야 합니다
            await updateMutation.mutateAsync({
                updateList: selectedRows.map(id => ({ stndMetgEntEpnReqSeq: Number(id) })),
            });

            toast({
                title: '성공',
                description: '반려 처리가 완료되었습니다.',
                variant: 'default',
            });

            setIsModalOpen(false);
            setSelectedRows([]);
            setRejectReason(''); // 초기화
        } catch (error) {
            console.error('반려 처리 실패:', error);
        }
    };

    const onSubmit = () => {
        // 검색어 변경 시 1페이지로 이동
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.PARTICIPATION_EXPENSE_REQUEST}?page=1`);
    };

    const totalCount = listData?.totalElements || 0;
    const totalPages = listData?.totalPages || 0;

    return (
        <>
            <Title>참가경비 신청</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                data={listData?.content || []} 
                totalCount={totalCount} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
                handleRowSelect={handleRowSelect}
                isLoading={isLoading}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={20}
                totalCount={totalPages}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setIsModalOpen={setIsModalOpen}
            />
            <ReasonInputModal 
                isOpen={isModalOpen} 
                onClose={() => { setIsModalOpen(false); setRejectReason(''); }} 
                onSave={onSaveReject}
                reason={rejectReason}
                onReasonChange={setRejectReason}
            />
        </>
    );
};

export default ParticipationExpenseRequest;
