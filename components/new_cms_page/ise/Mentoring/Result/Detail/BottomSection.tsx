'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useUpdateResultList } from '../../hooks';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

interface Props {
    mtrgResultSeq: string;
    refetch: () => void;
}

const BottomSection = ({ mtrgResultSeq, refetch }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();
    const updateResultMutation = useUpdateResultList();
    const insertRejectReasonMutation = useInsertRejectReason();

    const onRedirect = () => {
        router.push(ISE.MENTORING.RESULT);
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
                const updateData = [{
                    stu: '01', // 미승인(대기)
                    mtrgResultSeq: mtrgResultSeq,
                    userId: 'admin', // TODO: 실제 사용자 ID로 변경 필요
                }];

                updateResultMutation.mutate(
                    { updateResultList: updateData },
                    {
                        onSuccess: () => {
                            alert('미승인 처리되었습니다.');
                            refetch();
                            onRedirect();
                        },
                        onError: () => {
                            alert('미승인 처리 중 오류가 발생했습니다.');
                        },
                    }
                );
            });
        },
        onApprove: () => {
            onConfirm('승인 하시겠습니까?', () => {
                const updateData = [{
                    stu: '02', // 승인
                    mtrgResultSeq: mtrgResultSeq,
                    userId: 'admin', // TODO: 실제 사용자 ID로 변경 필요
                }];

                updateResultMutation.mutate(
                    { updateResultList: updateData },
                    {
                        onSuccess: () => {
                            alert('승인되었습니다.');
                            refetch();
                            onRedirect();
                        },
                        onError: () => {
                            alert('승인 처리 중 오류가 발생했습니다.');
                        },
                    }
                );
            });
        },
        onSaveReject: async () => {
            if (!rejectReason.trim()) {
                alert('반려 사유를 입력해주세요.');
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

                    alert('반려되었습니다.');
                    setIsRejectModalOpen(false);
                    setRejectReason('');
                    refetch();
                    onRedirect();
                } catch (error) {
                    console.error('반려 처리 실패:', error);
                    alert('반려 처리 중 오류가 발생했습니다.');
                }
            }
        },
        onPdf: () => {
            // TODO: PDF 다운로드 기능 구현
            alert('PDF 다운로드 기능은 추후 구현 예정입니다.');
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
                >
                    PDF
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
                setReason={setRejectReason}
            />
        </section>
    );
};

export default BottomSection;
