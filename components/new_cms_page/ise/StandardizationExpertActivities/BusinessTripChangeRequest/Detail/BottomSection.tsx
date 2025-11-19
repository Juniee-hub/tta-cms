'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useUpdateExpertTripChangeApplicationList as useUpdateTripChangeApplicationList } from '../../hooks';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

interface Props {
    seq: string;
    schdStu: string;
    onPdf?: () => void;
    isPdfLoading?: boolean;
}

const BottomSection = ({ seq, schdStu, onPdf, isPdfLoading = false }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const router = useRouter();
    const updateMutation = useUpdateTripChangeApplicationList();
    const insertRejectReasonMutation = useInsertRejectReason();

    const onRedirect = () => {
        router.push(ISE.STANDARDIZATION_EXPERT_ACTIVITIES.BUSINESS_TRIP_CHANGE_REQUEST);
    };

    const handleStatusUpdate = async (status: '01' | '02' | '03') => {
        const statusText = status === '01' ? '미승인' : status === '02' ? '승인' : '반려';
        const isConfirmed = window.confirm(`${statusText} 처리하시겠습니까?`);
        
        if (isConfirmed) {
            try {
                await updateMutation.mutateAsync({
                    updateList: [{
                        seq,
                        schdStu: status,
                    }],
                });
                alert(`${statusText} 처리되었습니다.`);
                onRedirect();
            } catch (error) {
                console.error(`${statusText} 처리 실패:`, error);
                alert(`${statusText} 처리에 실패했습니다.`);
            }
        }
    };

    const actions = {
        onUnApprove: () => {
            handleStatusUpdate('01'); // 01: 대기 (미승인)
        },
        onApprove: () => {
            handleStatusUpdate('02'); // 02: 승인
        },
        onSave: async (reason: string) => {
            if (!reason.trim()) {
                alert('반려 사유를 입력해주세요.');
                return;
            }

            const isConfirmed = window.confirm('반려 처리하시겠습니까?');
            if (isConfirmed) {
                try {
                    // 1. 상태 변경
                    await updateMutation.mutateAsync({
                        updateList: [{
                            seq,
                            schdStu: '03', // 03: 반려
                        }],
                    });

                    // 2. 반려 사유 등록
                    await insertRejectReasonMutation.mutateAsync({
                        menuId: '출장변경신청',
                        targetTable: 'TB_STND_METG_ENT_EPN_REQ',
                        targetKey: seq,
                        rejectReason: reason,
                        rejectedBy: 'admin', // TODO: 실제 사용자 ID로 변경
                        stuBefore: schdStu,
                        stuAfter: '03',
                        isDeleted: 'N',
                        userId: 'admin', // TODO: 실제 사용자 ID로 변경
                    });

                    alert('반려 처리되었습니다.');
                    setIsRejectModalOpen(false);
                    onRedirect();
                } catch (error) {
                    console.error('반려 처리 실패:', error);
                    alert('반려 처리에 실패했습니다.');
                }
            }
        },
    };

    // 이미 승인/반려된 경우 버튼 비활성화
    const isProcessed = schdStu === '02' || schdStu === '03';

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.STANDARDIZATION_EXPERT_ACTIVITIES.BUSINESS_TRIP_CHANGE_REQUEST}>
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
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="red" 
                    onClick={actions.onUnApprove}
                    disabled={isProcessed}
                >
                    미승인
                </Button>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="blue" 
                    onClick={() => setIsRejectModalOpen(true)}
                    disabled={isProcessed}
                >
                    반려
                </Button>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="navy" 
                    onClick={actions.onApprove}
                    disabled={isProcessed}
                >
                    승인
                </Button>
            </div>
            <ReasonInputModal 
                isOpen={isRejectModalOpen} 
                onClose={() => setIsRejectModalOpen(false)} 
                onSave={actions.onSave}
            />
        </section>
    );
};

export default BottomSection;
