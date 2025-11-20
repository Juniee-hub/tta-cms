'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useUpdateCMSExpertList } from '../../hooks/useMemberQueries';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { message } from 'antd';

interface Props {
    expertId?: string;
    onPdf?: () => void;
    isPdfLoading?: boolean;
}

const BottomSection = ({ expertId, onPdf, isPdfLoading = false }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();
    const updateCMSExpertListMutation = useUpdateCMSExpertList();
    const insertRejectReasonMutation = useInsertRejectReason();
    const [messageApi, contextHolder] = message.useMessage();

    const expSeq = expertId ? Number(expertId) : NaN;
    const isUpdating = updateCMSExpertListMutation.isPending || insertRejectReasonMutation.isPending;

    const onRedirect = () => {
        router.push(ISE.MEMBER.EXPERT);
    };

    const ensureValidExpSeq = () => {
        if (Number.isNaN(expSeq)) {
            messageApi.error('잘못된 전문가 ID입니다.');
            return null;
        }
        return expSeq;
    };

    const onConfirm = (confirmMessage: string, callback: () => void) => {
        const confirmed = window.confirm(confirmMessage);
        if (confirmed) {
            callback();
        }
    };

    const handleStatusUpdate = async (statusCode: '01' | '02', successMessage: string) => {
        const validExpSeq = ensureValidExpSeq();
        if (validExpSeq === null) {
            return;
        }

        try {
            await updateCMSExpertListMutation.mutateAsync({
                updateCMSExpertList: [
                    {
                        expSeq: validExpSeq,
                        stu: statusCode,
                    },
                ],
            });
            messageApi.success(successMessage);
            onRedirect();
        } catch (error: any) {
            const errorMessage = error?.response?.data?.result?.resultMsg || error?.message || '상태 변경에 실패했습니다.';
            messageApi.error(errorMessage);
        }
    };

    const onSaveReject = async () => {
        const validExpSeq = ensureValidExpSeq();
        if (validExpSeq === null) {
            return;
        }

        const trimmedReason = rejectReason.trim();
        if (!trimmedReason) {
            messageApi.warning('반려 사유를 입력해주세요.');
            return;
        }

        try {
            await insertRejectReasonMutation.mutateAsync({
                targetKey: validExpSeq.toString(),
                rejectReason: trimmedReason,
                menuId: 'MEMBER_EXPERT',
                targetTable: 'ISE_TB_EXP',
                stuBefore: '01',
                stuAfter: '03',
            });

            await updateCMSExpertListMutation.mutateAsync({
                updateCMSExpertList: [
                    {
                        expSeq: validExpSeq,
                        stu: '03',
                    },
                ],
            });

            messageApi.success('반려되었습니다.');
            setIsRejectModalOpen(false);
            setRejectReason('');
            onRedirect();
        } catch (error: any) {
            const errorMessage = error?.response?.data?.result?.resultMsg || error?.message || '반려에 실패했습니다.';
            messageApi.error(errorMessage);
        }
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            {contextHolder}
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.MEMBER.EXPERT}>
                    목록
                </LinkButton>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="blue"
                    onClick={() => {
                        if (isPdfLoading || isUpdating) return;
                        if (onPdf) {
                            onPdf();
                            return;
                        }
                        alert('PDF 출력 대상이 준비되지 않았습니다.');
                    }}
                    disabled={isPdfLoading || isUpdating}
                >
                    {isPdfLoading ? 'PDF 생성 중...' : 'PDF'}
                </Button>
            </div>
            <div className="flex gap-3">
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="red"
                    onClick={() => onConfirm('미승인 하시겠습니까?', () => void handleStatusUpdate('01', '미승인으로 변경되었습니다.'))}
                    disabled={isUpdating}
                >
                    미승인
                </Button>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="blue"
                    onClick={() => setIsRejectModalOpen(true)}
                    disabled={isUpdating}
                >
                    반려
                </Button>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="navy"
                    onClick={() => onConfirm('승인 하시겠습니까?', () => void handleStatusUpdate('02', '승인되었습니다.'))}
                    disabled={isUpdating}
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
                onSave={onSaveReject}
                reason={rejectReason}
                onReasonChange={setRejectReason}
            />
        </section>
    );
};

export default BottomSection;
