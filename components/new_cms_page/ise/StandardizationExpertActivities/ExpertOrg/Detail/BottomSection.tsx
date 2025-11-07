'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useToast } from '@/hooks/use-toast';
import { useUpdateExpertsOrganMngList } from '../../hooks/useExpertActivitiesQueries';
import { useInsertRejectReason } from '../../../common/hooks/useCommonQueries';
import type { ExpertsOrganMngDetail } from '../../api/expertActivities';

interface Props {
    detailData: ExpertsOrganMngDetail;
}

const BottomSection = ({ detailData }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();
    const { toast } = useToast();

    // API Mutations
    const updateMutation = useUpdateExpertsOrganMngList();
    const insertRejectReasonMutation = useInsertRejectReason();

    const handlePDF = () => {
        // TODO: PDF 다운로드 기능 구현
        console.log('PDF 다운로드');
    };

    const onRedirect = () => {
        router.push(ISE.STANDARDIZATION_EXPERT_ACTIVITIES.EXPERT_ORG);
    };

    // 승인 처리
    const onApprove = async () => {
        const isConfirmed = window.confirm('승인 하시겠습니까?');
        if (!isConfirmed) return;

        try {
            console.log('🟢 승인 요청:', { expUnitOrgUptReqSeq: detailData.expUnitOrgUptReqSeq });

            const result = await updateMutation.mutateAsync({
                updateList: [{
                    expUnitOrgUptReqSeq: detailData.expUnitOrgUptReqSeq,
                    stu: '02' // 승인
                }]
            });

            const isSuccess = result.resultMsg?.includes('성공') || result.resultMsg?.includes('완료');

            toast({
                title: isSuccess ? '성공' : '실패',
                description: result.resultMsg || '승인 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setTimeout(() => onRedirect(), 1000);
            }
        } catch (error) {
            console.error('승인 처리 실패:', error);
            toast({
                title: '오류',
                description: '승인 처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        }
    };

    // 미승인 처리
    const onUnApprove = async () => {
        const isConfirmed = window.confirm('미승인 하시겠습니까?');
        if (!isConfirmed) return;

        try {
            console.log('🟡 미승인 요청:', { expUnitOrgUptReqSeq: detailData.expUnitOrgUptReqSeq });

            const result = await updateMutation.mutateAsync({
                updateList: [{
                    expUnitOrgUptReqSeq: detailData.expUnitOrgUptReqSeq,
                    stu: '01' // 대기 (미승인)
                }]
            });

            const isSuccess = result.resultMsg?.includes('성공') || result.resultMsg?.includes('완료');

            toast({
                title: isSuccess ? '성공' : '실패',
                description: result.resultMsg || '미승인 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setTimeout(() => onRedirect(), 1000);
            }
        } catch (error) {
            console.error('미승인 처리 실패:', error);
            toast({
                title: '오류',
                description: '미승인 처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        }
    };

    // 반려 처리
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
            console.log('🔴 반려 요청:', { expUnitOrgUptReqSeq: detailData.expUnitOrgUptReqSeq, rejectReason });

            // 1. 반려 사유 저장
            await insertRejectReasonMutation.mutateAsync({
                targetTable: 'TBL_EXP_UNIT_ORG_UPT_REQ',
                targetKey: String(detailData.expUnitOrgUptReqSeq),
                rejectReason: rejectReason,
                stuBefore: '01', // 대기
                stuAfter: '03', // 반려
            });

            // 2. 상태 업데이트
            const result = await updateMutation.mutateAsync({
                updateList: [{
                    expUnitOrgUptReqSeq: detailData.expUnitOrgUptReqSeq,
                    stu: '03' // 반려
                }]
            });

            const isSuccess = result.resultMsg?.includes('성공') || result.resultMsg?.includes('완료');

            toast({
                title: isSuccess ? '성공' : '실패',
                description: result.resultMsg || '반려 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setIsRejectModalOpen(false);
                setRejectReason('');
                setTimeout(() => onRedirect(), 1000);
            }
        } catch (error) {
            console.error('반려 처리 실패:', error);
            toast({
                title: '오류',
                description: '반려 처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        }
    };

    return (
        <>
            <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
                <div className="flex gap-3">
                    <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.STANDARDIZATION_EXPERT_ACTIVITIES.EXPERT_ORG}>
                        목록
                    </LinkButton>
                    <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={handlePDF}>
                        PDF
                    </Button>
                </div>
                <div className="flex gap-3">
                    <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={onUnApprove}>
                        미승인
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={() => setIsRejectModalOpen(true)}>
                        반려
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onApprove}>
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
