'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useUpdateMandatoryPerformanceList } from '../../hooks/useExpertActivitiesQueries';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';

interface Props {
    seq: string;
    currentStatus: string;
    onPdf?: () => void;
    isPdfLoading?: boolean;
}

const BottomSection = ({ seq, currentStatus, onPdf, isPdfLoading = false }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const updateMutation = useUpdateMandatoryPerformanceList();
    const insertRejectReasonMutation = useInsertRejectReason();
    const { toast } = useToast();
    const queryClient = useQueryClient();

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

    const invalidateQueries = () => {
        queryClient.invalidateQueries({ queryKey: ['mandatoryPerformanceDetail', seq] });
        queryClient.invalidateQueries({ queryKey: ['mandatoryPerformanceList'] });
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

    const onUnApprove = async () => {
        const confirmed = window.confirm('미승인 하시겠습니까?');
        if (!confirmed) return;

        try {
            const result = await updateMutation.mutateAsync({
                updateList: [
                    {
                        stu: '01',
                        seq: Number(seq),
                        apprDd: null,
                    },
                ],
            });

            if (handleMutationResult(result.resultMsg, '미승인 처리가 완료되었습니다.')) {
                invalidateQueries();
            }
        } catch (error) {
            console.error('미승인 실패:', error);
            toast({
                title: '오류',
                description: '미승인 처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        }
    };

    const onApprove = async () => {
        const confirmed = window.confirm('승인 하시겠습니까?');
        if (!confirmed) return;

        try {
            const result = await updateMutation.mutateAsync({
                updateList: [
                    {
                        stu: '02',
                        seq: Number(seq),
                        apprDd: getCurrentTimestamp(),
                    },
                ],
            });

            if (handleMutationResult(result.resultMsg, '승인 처리가 완료되었습니다.')) {
                invalidateQueries();
            }
        } catch (error) {
            console.error('승인 실패:', error);
            toast({
                title: '오류',
                description: '승인 처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        }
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
            await insertRejectReasonMutation.mutateAsync({
                targetKey: seq,
                rejectReason: rejectReason.trim(),
                menuId: 'PERFORMANCE_RECORDS',
                targetTable: 'ISE_TB_ACT_CARR_CMAN_APT_RELT',
                stuBefore: currentStatus,
                stuAfter: '03',
            });

            const result = await updateMutation.mutateAsync({
                updateList: [
                    {
                        stu: '03',
                        seq: Number(seq),
                        apprDd: null,
                    },
                ],
            });

            if (handleMutationResult(result.resultMsg, '반려 처리가 완료되었습니다.')) {
                setIsRejectModalOpen(false);
                setRejectReason('');
                invalidateQueries();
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

    const handlePdf = () => {
        if (isPdfLoading) return;
        if (onPdf) {
            onPdf();
            return;
        }
        console.warn('PDF 출력 대상이 준비되지 않았습니다.');
    };

    return (
        <>
            <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
                <div className="flex gap-3">
                    <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.STANDARDIZATION_EXPERT_ACTIVITIES.PERFORMANCE_RECORDS}>
                        목록
                    </LinkButton>
                    <Button
                        width="w-[120px]"
                        fontWeight="bold"
                        variant="blue"
                        onClick={handlePdf}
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
                        onClick={onUnApprove}
                        disabled={updateMutation.isPending}
                    >
                        미승인
                    </Button>
                    <Button 
                        width="w-[120px]" 
                        fontWeight="bold" 
                        variant="blue" 
                        onClick={() => setIsRejectModalOpen(true)}
                        disabled={updateMutation.isPending}
                    >
                        반려
                    </Button>
                    <Button 
                        width="w-[120px]" 
                        fontWeight="bold" 
                        variant="navy" 
                        onClick={onApprove}
                        disabled={updateMutation.isPending}
                    >
                        승인
                    </Button>
                </div>
            </section>
            <ReasonInputModal 
                isOpen={isRejectModalOpen} 
                onClose={() => {
                    setIsRejectModalOpen(false);
                    setRejectReason('');
                }} 
                onSave={onSaveReject}
                reason={rejectReason}
                onReasonChange={setRejectReason}
            />
        </>
    );
};

export default BottomSection;
