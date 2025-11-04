'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useUpdateApplyList } from '../../hooks';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

interface Props {
    mtrgReqSeq: string;
}

const BottomSection = ({ mtrgReqSeq }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();
    const updateMutation = useUpdateApplyList();
    const insertRejectReasonMutation = useInsertRejectReason();

    const onRedirect = () => {
        router.push(ISE.MENTORING.APPLY);
    };

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }
    };

    const actions = {
        onUnApprove: async () => {
            onConfirm('미승인 하시겠습니까?', async () => {
                try {
                    await updateMutation.mutateAsync({
                        updateApplyList: [
                            {
                                stu: '01', // 미승인 (대기)
                                mtrgReqSeq: mtrgReqSeq,
                            },
                        ],
                    });
                    alert('미승인되었습니다.');
                    onRedirect();
                } catch (error) {
                    console.error('미승인 실패:', error);
                    alert('미승인에 실패했습니다.');
                }
            });
        },
        onApprove: async () => {
            onConfirm('승인 하시겠습니까?', async () => {
                try {
                    await updateMutation.mutateAsync({
                        updateApplyList: [
                            {
                                stu: '02', // 승인
                                mtrgReqSeq: mtrgReqSeq,
                            },
                        ],
                    });
                    alert('승인되었습니다.');
                    onRedirect();
                } catch (error) {
                    console.error('승인 실패:', error);
                    alert('승인에 실패했습니다.');
                }
            });
        },
        onSave: async () => {
            try {
                // 1. 반려 사유 저장
                await insertRejectReasonMutation.mutateAsync({
                    targetKey: mtrgReqSeq,
                    rejectReason: rejectReason,
                    menuId: 'MENTORING_APPLY',
                    targetTable: 'ISE_TB_MTRG_REQ',
                    stuBefore: '01',
                    stuAfter: '04', // 멘토링은 04가 반려
                });

                // 2. 상태 업데이트
                await updateMutation.mutateAsync({
                    updateApplyList: [
                        {
                            stu: '04', // 반려 (멘토링은 04)
                            mtrgReqSeq: mtrgReqSeq,
                        },
                    ],
                });

                alert('반려되었습니다.');
                setIsRejectModalOpen(false);
                setRejectReason('');
                onRedirect();
            } catch (error) {
                console.error('반려 실패:', error);
                alert('반려에 실패했습니다.');
            }
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.MENTORING.APPLY}>
                    목록
                </LinkButton>
                <Button width="w-[120px]" fontWeight="bold" variant="blue">
                    PDF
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
                    반려(보완)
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
                onClose={() => setIsRejectModalOpen(false)} 
                onSave={actions.onSave}
                reason={rejectReason}
                onReasonChange={setRejectReason}
            />
        </section>
    );
};

export default BottomSection;
