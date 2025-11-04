'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useUpdateMeetingList } from '../../hooks';

interface Props {
    mtrgCommSeq: string;
    refetch: () => void;
}

const BottomSection = ({ mtrgCommSeq, refetch }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();
    const updateMeetingMutation = useUpdateMeetingList();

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
        onSaveReject: () => {
            if (!rejectReason.trim()) {
                alert('반려 사유를 입력해주세요.');
                return;
            }

            onConfirm('반려 하시겠습니까?', () => {
                const updateData = [{
                    stu: '03', // 반려
                    mtrgCommSeq: mtrgCommSeq,
                    userId: 'admin', // TODO: 실제 사용자 ID로 변경 필요
                }];

                updateMeetingMutation.mutate(
                    { updateMeetingList: updateData },
                    {
                        onSuccess: () => {
                            alert('반려되었습니다.');
                            setIsRejectModalOpen(false);
                            setRejectReason('');
                            refetch();
                            onRedirect();
                        },
                        onError: () => {
                            alert('반려 처리 중 오류가 발생했습니다.');
                        },
                    }
                );
            });
        },
        onPdf: () => {
            // TODO: PDF 다운로드 기능 구현
            alert('PDF 다운로드 기능은 추후 구현 예정입니다.');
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
