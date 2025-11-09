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
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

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
    const insertRejectReasonMutation = useInsertRejectReason();

    const getCurrentTimestamp = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    };

    const showSelectionError = (message: string) => {
        toast({
            title: '오류',
            description: message,
            variant: 'destructive',
        });
    };

    const handleUpdateStatus = async (status: '01' | '02' | '03', targetIds: string[], successMessage: string) => {
        if (targetIds.length === 0) {
            showSelectionError('선택된 항목이 없습니다.');
            return false;
        }

        try {
            const updateList = targetIds.map((id) => ({
                stndMetgEntEpnReqSeq: Number(id),
                stu: status,
                apprDd: status === '02' ? getCurrentTimestamp() : null,
            }));

            const result = await updateMutation.mutateAsync({ updateList });
            const isSuccess = result?.resultMsg?.includes('성공') || result?.resultMsg?.includes('완료');

            toast({
                title: isSuccess ? '성공' : '실패',
                description: result?.resultMsg || successMessage,
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setSelectedRows([]);
            }

            return isSuccess;
        } catch (error) {
            console.error('상태 업데이트 실패:', error);
            toast({
                title: '오류',
                description: '처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
            return false;
        }
    };

    const onApproveSelected = async () => {
        await handleUpdateStatus('02', selectedRows, '승인 처리가 완료되었습니다.');
    };

    const onUnApproveSelected = async () => {
        await handleUpdateStatus('01', selectedRows, '미승인 처리가 완료되었습니다.');
    };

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

        if (selectedRows.length !== 1) {
            showSelectionError('반려는 한 번에 하나의 항목만 선택할 수 있습니다.');
            return;
        }

        const targetId = selectedRows[0];
        const targetItem = listData?.content?.find(
            (item) => item.stndMetgEntEpnReqSeq.toString() === targetId,
        );

        try {
            await insertRejectReasonMutation.mutateAsync({
                targetKey: targetId,
                rejectReason: rejectReason.trim(),
                menuId: 'PARTICIPATION_EXPENSE_REQUEST',
                targetTable: 'TB_STND_METG_ENT_EPN_REQ',
                stuBefore: targetItem?.stu ?? '01',
                stuAfter: '03',
            });

            const isSuccess = await handleUpdateStatus('03', [targetId], '반려 처리가 완료되었습니다.');

            if (isSuccess) {
                setIsModalOpen(false);
                setRejectReason('');
            }
        } catch (error) {
            console.error('반려 처리 실패:', error);
            toast({
                title: '오류',
                description: '반려 처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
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
                setIsModalOpen={setIsModalOpen}
                onApprove={onApproveSelected}
                onUnApprove={onUnApproveSelected}
                isProcessing={updateMutation.isPending || insertRejectReasonMutation.isPending}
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
