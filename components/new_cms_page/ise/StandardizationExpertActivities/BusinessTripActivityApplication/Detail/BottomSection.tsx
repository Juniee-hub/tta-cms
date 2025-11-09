'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useUpdateDemandSurveyActMngList } from '../../hooks/useAdditionalActivitiesQueries';
import { useToast } from '@/hooks/use-toast';

interface Props {
    interStndMetgActPlanSeq: string;
    onPdf?: () => void;
    isPdfLoading?: boolean;
}

const BottomSection = ({ interStndMetgActPlanSeq, onPdf, isPdfLoading = false }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();
    const { toast } = useToast();
    const updateMutation = useUpdateDemandSurveyActMngList();

    const onRedirect = () => {
        router.push(ISE.STANDARDIZATION_EXPERT_ACTIVITIES.BUSINESS_TRIP_ACTIVITY_APPLICATION);
    };

    const handleUpdateStatus = async (status: string, message: string) => {
        try {
            await updateMutation.mutateAsync({
                updateList: [{
                    stu: status,
                    interStndMetgActPlanSeq: interStndMetgActPlanSeq,
                }],
            });

            toast({
                title: '성공',
                description: message,
                variant: 'default',
            });

            onRedirect();
        } catch (error) {
            console.error('상태 업데이트 실패:', error);
            toast({
                title: '오류',
                description: '처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        }
    };

    const actions = {
        onUnApprove: () => {
            const confirmed = window.confirm('미승인 하시겠습니까?');
            if (confirmed) {
                handleUpdateStatus('01', '미승인 처리가 완료되었습니다.');
            }
        },
        onApprove: () => {
            const confirmed = window.confirm('승인 하시겠습니까?');
            if (confirmed) {
                handleUpdateStatus('02', '승인 처리가 완료되었습니다.');
            }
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

            try {
                await updateMutation.mutateAsync({
                    updateList: [{
                        stu: '03', // 반려 상태
                        interStndMetgActPlanSeq: interStndMetgActPlanSeq,
                    }],
                });

                toast({
                    title: '성공',
                    description: '반려 처리가 완료되었습니다.',
                    variant: 'default',
                });

                setIsRejectModalOpen(false);
                setRejectReason('');
                onRedirect();
            } catch (error) {
                console.error('반려 처리 실패:', error);
                toast({
                    title: '오류',
                    description: '반려 처리 중 오류가 발생했습니다.',
                    variant: 'destructive',
                });
            }
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.STANDARDIZATION_EXPERT_ACTIVITIES.BUSINESS_TRIP_ACTIVITY_APPLICATION}>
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
                        toast({
                            title: '알림',
                            description: 'PDF 출력 대상이 준비되지 않았습니다.',
                        });
                    }}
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
                    onClick={actions.onApprove}
                    disabled={updateMutation.isPending}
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
