'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useUpdateMeetingList } from '../../hooks';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

interface Props {
    mtrgCommSeq: string;
    refetch: () => void;
    onPdf?: () => void;
    isPdfLoading?: boolean;
}

const BottomSection = ({ mtrgCommSeq, refetch, onPdf, isPdfLoading = false }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();
    const updateMeetingMutation = useUpdateMeetingList();
    const insertRejectReasonMutation = useInsertRejectReason();

    const onRedirect = () => {
        router.push(ISE.MENTORING.MEETING);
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
                    mtrgCommSeq: mtrgCommSeq,
                    userId: 'admin', // TODO: 실제 사용자 ID로 변경 필요
                }];

                updateMeetingMutation.mutate(
                    { updateMeetingList: updateData },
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
                    mtrgCommSeq: mtrgCommSeq,
                    userId: 'admin', // TODO: 실제 사용자 ID로 변경 필요
                }];

                updateMeetingMutation.mutate(
                    { updateMeetingList: updateData },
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
                        targetKey: mtrgCommSeq,
                        rejectReason: rejectReason,
                        menuId: 'MENTORING_MEETING',
                        targetTable: 'ISE_TB_MTRG_COMM',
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
            if (isPdfLoading) return;
            if (onPdf) {
                onPdf();
                return;
            }
            alert('PDF 출력 대상이 준비되지 않았습니다.');
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.MENTORING.MEETING}>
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
                    disabled={updateMeetingMutation.isPending}
                >
                    미승인
                </Button>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="blue" 
                    onClick={() => setIsRejectModalOpen(true)}
                    disabled={updateMeetingMutation.isPending}
                >
                    반려
                </Button>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="navy" 
                    onClick={actions.onApprove}
                    disabled={updateMeetingMutation.isPending}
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
