'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useToast } from '@/hooks/use-toast';
import { useUpdateExpertsOrganMngList } from '../../hooks/useExpertActivitiesQueries';
import { useInsertRejectReason } from '../../../common/hooks/useCommonQueries';
import type { ExpertsOrganMngDetail } from '../../api/expertActivities';
import { useQueryClient } from '@tanstack/react-query';

interface Props {
    detailData: ExpertsOrganMngDetail;
    onPdf?: () => void;
    isPdfLoading?: boolean;
}

const BottomSection = ({ detailData, onPdf, isPdfLoading = false }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const { toast } = useToast();

    // API Mutations
    const updateMutation = useUpdateExpertsOrganMngList();
    const insertRejectReasonMutation = useInsertRejectReason();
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

    const handlePDF = () => {
        if (onPdf) {
            onPdf();
            return;
        }
        console.warn('PDF 출력 핸들러가 연결되어 있지 않습니다.');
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
                    stu: '02', // 승인
                    apprDd: getCurrentTimestamp(),
                }]
            });

            const isSuccess = result.resultMsg?.includes('성공') || result.resultMsg?.includes('완료');

            toast({
                title: isSuccess ? '성공' : '실패',
                description: result.resultMsg || '승인 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                queryClient.invalidateQueries({ queryKey: ['expertsOrganMngDetail', detailData.expUnitOrgUptReqSeq] });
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
                    stu: '01', // 미승인
                    apprDd: null,
                }]
            });

            const isSuccess = result.resultMsg?.includes('성공') || result.resultMsg?.includes('완료');

            toast({
                title: isSuccess ? '성공' : '실패',
                description: result.resultMsg || '미승인 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                queryClient.invalidateQueries({ queryKey: ['expertsOrganMngDetail', detailData.expUnitOrgUptReqSeq] });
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
                stuBefore: '01', // 미승인
                stuAfter: '03', // 반려
            });

            // 2. 상태 업데이트
            const result = await updateMutation.mutateAsync({
                updateList: [{
                    expUnitOrgUptReqSeq: detailData.expUnitOrgUptReqSeq,
                    stu: '03', // 반려
                    apprDd: null,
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
                queryClient.invalidateQueries({ queryKey: ['expertsOrganMngDetail', detailData.expUnitOrgUptReqSeq] });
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
                    <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={handlePDF} disabled={isPdfLoading}>
                        {isPdfLoading ? 'PDF 생성 중...' : 'PDF'}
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
