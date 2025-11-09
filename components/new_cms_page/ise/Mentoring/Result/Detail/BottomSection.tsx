'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useUpdateResultList } from '../../hooks';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useToast } from '@/hooks/use-toast';
import type { UpdateResultListParams } from '../../api/mentoringResult';
import { useQueryClient } from '@tanstack/react-query';
import { mentoringResultKeys } from '../../hooks/useMentoringResultQueries';

interface Props {
    mtrgResultSeq: string;
    onPdf?: () => void;
    isPdfLoading?: boolean;
    onRefetch?: () => void;
}

const BottomSection = ({ mtrgResultSeq, onPdf, isPdfLoading = false, onRefetch }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const updateResultMutation = useUpdateResultList();
    const insertRejectReasonMutation = useInsertRejectReason();
    const { toast } = useToast();
    const queryClient = useQueryClient();

    const isSuccessResponse = (message?: string) => {
        if (!message) return true;
        return message.includes('성공') || message.includes('완료') || message.includes('성공적으로');
    };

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

    const handleUpdate = async (params: UpdateResultListParams, successMessage: string) => {
        try {
            const result = await updateResultMutation.mutateAsync(params);
            const success = isSuccessResponse(result?.resultMsg);

            toast({
                title: success ? '성공' : '실패',
                description: result?.resultMsg || successMessage,
                variant: success ? 'default' : 'destructive',
            });

            if (success) {
                queryClient.invalidateQueries({ queryKey: mentoringResultKeys.detail({ mtrgResultSeq }) });
                queryClient.invalidateQueries({ queryKey: mentoringResultKeys.all });
                onRefetch?.();
            }
        } catch (error) {
            console.error('[MentoringResultDetail] 상태 변경 실패:', error);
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
            onConfirm('미승인 하시겠습니까?', () => {
                const updateData: UpdateResultListParams = {
                    updateResultList: [{
                        stu: '01',
                        mtrgResultSeq: Number(mtrgResultSeq),
                        apprDd: null,
                    }],
                };

                void handleUpdate(updateData, '미승인 처리되었습니다.');
            });
        },
        onApprove: () => {
            onConfirm('승인 하시겠습니까?', () => {
                const updateData: UpdateResultListParams = {
                    updateResultList: [{
                        stu: '02',
                        mtrgResultSeq: Number(mtrgResultSeq),
                        apprDd: getCurrentTimestamp(),
                    }],
                };

                void handleUpdate(updateData, '승인되었습니다.');
            });
        },
        onSaveReject: async () => {
            if (!rejectReason.trim()) {
                toast({
                    title: '오류',
                    description: '반려 사유를 입력해주세요.',
                    variant: 'destructive',
                });
                return;
            }

            const confirmed = window.confirm('반려 하시겠습니까?');
            if (confirmed) {
                try {
                    // 반려 사유 저장 (반려 사유 API만 호출, 상태 변경은 API에서 처리)
                    await insertRejectReasonMutation.mutateAsync({
                        targetKey: mtrgResultSeq,
                        rejectReason: rejectReason,
                        menuId: 'MENTORING_RESULT',
                        targetTable: 'ISE_TB_MTRG_RESULT',
                        stuBefore: '01',
                        stuAfter: '03', // 03: 반려
                    });

                    const updateData: UpdateResultListParams = {
                        updateResultList: [{
                            stu: '03',
                            mtrgResultSeq: Number(mtrgResultSeq),
                            apprDd: null,
                        }],
                    };

                    const result = await updateResultMutation.mutateAsync(updateData);
                    const success = isSuccessResponse(result?.resultMsg);

                    toast({
                        title: success ? '성공' : '실패',
                        description: result?.resultMsg || '반려 처리를 완료했습니다.',
                        variant: success ? 'default' : 'destructive',
                    });

                    if (!success) {
                        return;
                    }

                    setIsRejectModalOpen(false);
                    setRejectReason('');
                    queryClient.invalidateQueries({ queryKey: mentoringResultKeys.detail({ mtrgResultSeq }) });
                    queryClient.invalidateQueries({ queryKey: mentoringResultKeys.all });
                    onRefetch?.();
                } catch (error) {
                    console.error('반려 처리 실패:', error);
                    toast({
                        title: '오류',
                        description: '반려 처리 중 오류가 발생했습니다.',
                        variant: 'destructive',
                    });
                }
            }
        },
        onPdf: () => {
            if (isPdfLoading) return;
            if (onPdf) {
                onPdf();
                return;
            }
            toast({
                title: '안내',
                description: 'PDF 출력 대상이 준비되지 않았습니다.',
            });
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.MENTORING.RESULT}>
                    목록
                </LinkButton>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="blue"
                    onClick={actions.onPdf}
                    disabled={isPdfLoading}
                >
                    {isPdfLoading ? 'PDF 생성 중...' : 'PDF'}
                </Button>
            </div>
            <div className="flex gap-3">
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="red" 
                    onClick={actions.onUnApprove}
                    disabled={updateResultMutation.isPending}
                >
                    미승인
                </Button>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="blue" 
                    onClick={() => setIsRejectModalOpen(true)}
                    disabled={updateResultMutation.isPending}
                >
                    반려
                </Button>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="navy" 
                    onClick={actions.onApprove}
                    disabled={updateResultMutation.isPending}
                >
                    승인
                </Button>
            </div>
            <ReasonInputModal 
                isOpen={isRejectModalOpen} 
                onClose={() => {
                    setIsRejectModalOpen(false);
                    setRejectReason('');
                }} 
                onSave={actions.onSaveReject}
                reason={rejectReason}
                onReasonChange={setRejectReason}
            />
        </section>
    );
};

export default BottomSection;
