'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useUpdateActStopList } from '../../hooks/useExpertActivitiesQueries';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

interface Props {
    expDropReqSeq: string;
}

const BottomSection = ({ expDropReqSeq }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();
    const updateMutation = useUpdateActStopList();
    const insertRejectReasonMutation = useInsertRejectReason();

    const onRedirect = () => {
        router.push(ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_SUSPENSION);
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
                        actStopList: [
                            {
                                stu: '01', // 미승인 (대기)
                                expDropReqSeq: expDropReqSeq,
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
                        actStopList: [
                            {
                                stu: '02', // 승인
                                expDropReqSeq: expDropReqSeq,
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
                    targetKey: expDropReqSeq,
                    rejectReason: rejectReason,
                    menuId: 'ACTIVITY_SUSPENSION',
                    targetTable: 'ISE_TB_EXP_DROP_REQ',
                    stuBefore: '01',
                    stuAfter: '03',
                });

                // 2. 상태 업데이트
                await updateMutation.mutateAsync({
                    actStopList: [
                        {
                            stu: '03', // 반려
                            expDropReqSeq: expDropReqSeq,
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
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_SUSPENSION}>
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
                onClose={() => setIsRejectModalOpen(false)} 
                onSave={actions.onSave}
                reason={rejectReason}
                onReasonChange={setRejectReason}
            />
        </section>
    );
};

export default BottomSection;
