'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useUpdateTripExpensesApplicationList } from '../../hooks/useAdditionalActivitiesQueries';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

interface Props {
    requestSeq: number;
    currentStatus?: string;
    onPdf?: () => void;
    isPdfLoading?: boolean;
}

const BottomSection = ({ requestSeq, currentStatus = '01', onPdf, isPdfLoading = false }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const { toast } = useToast();
    const queryClient = useQueryClient();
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

    const handleStatusUpdate = async (
        status: '01' | '02' | '03',
        successMessage: string,
        extraPayload?: Record<string, unknown>,
    ) => {
        try {
            const result = await updateMutation.mutateAsync({
                updateList: [{
                    stndMetgEntEpnReqSeq: requestSeq,
                    stu: status,
                    apprDd: status === '02' ? getCurrentTimestamp() : null,
                    ...extraPayload,
                }],
            });

            const isSuccess = result?.resultMsg?.includes('성공') || result?.resultMsg?.includes('완료');

            toast({
                title: isSuccess ? '성공' : '실패',
                description: result?.resultMsg || successMessage,
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                queryClient.invalidateQueries({ queryKey: ['tripExpensesApplicationDetail', requestSeq.toString()] });
                queryClient.invalidateQueries({ queryKey: ['tripExpensesApplicationList'] });
                setIsRejectModalOpen(false);
                setRejectReason('');
            }
        } catch (error) {
            console.error('상태 업데이트 실패:', error);
            toast({
                title: '오류',
                description: '처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        }
    };

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const actions = {
        onUnApprove: () => {
            onConfirm('미승인 하시겠습니까?', () => handleStatusUpdate('01', '미승인 처리가 완료되었습니다.'));
        },
        onApprove: () => {
            onConfirm('승인 하시겠습니까?', () => handleStatusUpdate('02', '승인 처리가 완료되었습니다.'));
        },
        onSave: () => {
            if (!rejectReason.trim()) {
                toast({
                    title: '오류',
                    description: '반려 사유를 입력해주세요.',
                    variant: 'destructive',
                });
                return;
            }

            onConfirm('반려 하시겠습니까?', async () => {
                try {
                    await insertRejectReasonMutation.mutateAsync({
                        targetKey: String(requestSeq),
                        rejectReason: rejectReason.trim(),
                        menuId: 'PARTICIPATION_EXPENSE_REQUEST',
                        targetTable: 'TB_STND_METG_ENT_EPN_REQ',
                        stuBefore: currentStatus,
                        stuAfter: '03',
                    });

                    await handleStatusUpdate('03', '반려 처리가 완료되었습니다.');
                } catch (error) {
                    console.error('반려 처리 실패:', error);
                    toast({
                        title: '오류',
                        description: '반려 처리 중 오류가 발생했습니다.',
                        variant: 'destructive',
                    });
                }
            });
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.STANDARDIZATION_EXPERT_ACTIVITIES.PARTICIPATION_EXPENSE_REQUEST}>
                    목록
                </LinkButton>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="blue"
                    onClick={() => {
                        if (isPdfLoading) return;
                        if (onPdf) {
                            onPdf();
                            return;
                        }
                        alert('PDF 출력 대상이 준비되지 않았습니다.');
                    }}
                    disabled={isPdfLoading}
                >
                    {isPdfLoading ? 'PDF 생성 중...' : 'PDF'}
                </Button>
            </div>
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onUnApprove} disabled={updateMutation.isPending}>
                    미승인
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={() => setIsRejectModalOpen(true)} disabled={updateMutation.isPending}>
                    반려
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onApprove} disabled={updateMutation.isPending}>
                    승인
                </Button>
            </div>
            <ReasonInputModal 
                isOpen={isRejectModalOpen} 
                onClose={() => {
                    setIsRejectModalOpen(false);
                    setRejectReason('');
                }} 
                onSave={actions.onSave}
                reason={rejectReason}
                onReasonChange={setRejectReason}
            />
        </section>
    );
};

export default BottomSection;
