'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter, useParams } from 'next/navigation';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useIseMentoringManagementApi } from '../../api/mentoringManagement';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

interface Props {
    onPdf?: () => void;
    isPdfLoading?: boolean;
}

const BottomSection = ({ onPdf, isPdfLoading = false }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const { updatePlanList } = useIseMentoringManagementApi();
    const insertRejectReasonMutation = useInsertRejectReason();

    const isSuccessResponse = (message?: string) => {
        if (!message) return true;
        return message.includes('성공') || message.includes('완료') || message.includes('성공적으로');
    };

    const onRedirect = () => {
        router.push(ISE.MENTORING.PLAN);
    };

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const handleStatusUpdate = async (status: string, statusName: string) => {
        try {
            const result = await updatePlanList({
                updatePlanList: [{
                    mtrgPlanSeq: parseInt(id, 10),
                    stu: status,
                }],
            });

            const success = isSuccessResponse(result?.resultMsg);

            if (success) {
                onRedirect();
                return;
            }

            alert(result?.resultMsg || `${statusName} 처리에 실패했습니다.`);
        } catch (error) {
            console.error(`${statusName} 처리 실패:`, error);
            alert(`${statusName} 처리에 실패했습니다.`);
        }
    };

    const actions = {
        onUnApprove: () => {
            onConfirm('비승인 하시겠습니까?', () => {
                handleStatusUpdate('01', '비승인'); // 01: 비승인
            });
        },
        onApprove: () => {
            onConfirm('승인 하시겠습니까?', () => {
                handleStatusUpdate('02', '승인'); // 02: 승인
            });
        },
        onSave: async () => {
            if (!rejectReason.trim()) {
                alert('반려 사유를 입력해주세요.');
                return;
            }
            
            const confirmed = window.confirm('저장 하시겠습니까?');
            if (confirmed) {
                try {
                    // 반려 사유 저장 (반려 사유 API만 호출, 상태 변경은 API에서 처리)
                    await insertRejectReasonMutation.mutateAsync({
                        targetKey: id,
                        rejectReason: rejectReason,
                        menuId: 'MENTORING_PLAN',
                        targetTable: 'ISE_TB_MTRG_PLAN',
                        stuBefore: '01',
                        stuAfter: '03', // 03: 반려
                    });

                    const result = await updatePlanList({
                        updatePlanList: [{
                            mtrgPlanSeq: parseInt(id, 10),
                            stu: '03',
                        }],
                    });

                    const success = isSuccessResponse(result?.resultMsg);

                    if (success) {
                        setIsRejectModalOpen(false);
                        setRejectReason('');
                        onRedirect();
                        return;
                    }

                    alert(result?.resultMsg || '반려에 실패했습니다.');
                } catch (error) {
                    console.error('반려 처리 실패:', error);
                    alert('반려 처리에 실패했습니다.');
                }
            }
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.MENTORING.PLAN}>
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
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onUnApprove}>
                    비승인
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={() => setIsRejectModalOpen(true)}>
                    반려
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onApprove}>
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
