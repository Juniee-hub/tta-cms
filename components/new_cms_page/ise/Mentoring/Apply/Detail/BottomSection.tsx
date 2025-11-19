'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useUpdateApplyList } from '../../hooks';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';

interface Props {
    mtrgReqSeq: string;
    onPdf?: () => void;
    isPdfLoading?: boolean;
}

const BottomSection = ({ mtrgReqSeq, onPdf, isPdfLoading = false }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();
    const updateMutation = useUpdateApplyList();
    const insertRejectReasonMutation = useInsertRejectReason();
    const { toast } = useToast();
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

    const isMutationSuccess = (message?: string) => {
        if (!message) {
            return true;
        }

        const normalized = message.replace(/\s+/g, '').toLowerCase();
        const failureKeywords = ['실패', '오류', '에러', 'error', 'fail', '불가', '권한'];
        if (failureKeywords.some((keyword) => normalized.includes(keyword))) {
            return false;
        }

        const successKeywords = ['성공', '완료', '정상', '처리'];
        return successKeywords.some((keyword) => normalized.includes(keyword));
    };

    const handleMutationResult = (resultMsg?: string, fallbackMessage?: string) => {
        const isSuccess = isMutationSuccess(resultMsg);

        toast({
            title: isSuccess ? '성공' : '실패',
            description: resultMsg || fallbackMessage || '요청을 처리했습니다.',
            variant: isSuccess ? 'default' : 'destructive',
        });

        return Boolean(isSuccess);
    };

    const invalidateQueries = () => {
        queryClient.invalidateQueries({ queryKey: ['mentoringApplyDetail', mtrgReqSeq] });
        queryClient.invalidateQueries({ queryKey: ['mentoringApplyList'] });
    };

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
                    const result = await updateMutation.mutateAsync({
                        updateApplyList: [
                            {
                                stu: '01', // 미승인 (대기)
                                mtrgReqSeq: mtrgReqSeq,
                                apprDd: null,
                            },
                        ],
                    });
                    if (handleMutationResult(result.resultMsg, '미승인 처리가 완료되었습니다.')) {
                        invalidateQueries();
                        onRedirect();
                    }
                } catch (error) {
                    console.error('미승인 실패:', error);
                    toast({
                        title: '오류',
                        description: '미승인 처리 중 오류가 발생했습니다.',
                        variant: 'destructive',
                    });
                }
            });
        },
        onApprove: async () => {
            onConfirm('승인 하시겠습니까?', async () => {
                try {
                    const result = await updateMutation.mutateAsync({
                        updateApplyList: [
                            {
                                stu: '02', // 승인
                                mtrgReqSeq: mtrgReqSeq,
                                apprDd: getCurrentTimestamp(),
                            },
                        ],
                    });
                    if (handleMutationResult(result.resultMsg, '승인 처리가 완료되었습니다.')) {
                        invalidateQueries();
                        onRedirect();
                    }
                } catch (error) {
                    console.error('승인 실패:', error);
                    toast({
                        title: '오류',
                        description: '승인 처리 중 오류가 발생했습니다.',
                        variant: 'destructive',
                    });
                }
            });
        },
        onSave: async () => {
            if (!rejectReason.trim()) {
                toast({
                    title: '오류',
                    description: '반려 사유를 입력해주세요.',
                    variant: 'destructive',
                });
                return;
            }

        const confirmed = window.confirm('반려하시겠습니까?');
        if (!confirmed) {
            return;
        }

            try {
                // 1. 반려 사유 저장
                await insertRejectReasonMutation.mutateAsync({
                    targetKey: mtrgReqSeq,
                    rejectReason: rejectReason.trim(),
                    menuId: 'MENTORING_APPLY',
                    targetTable: 'ISE_TB_MTRG_REQ',
                    stuBefore: '01',
                    stuAfter: '04', // 멘토링은 04가 반려
                });

                // 2. 상태 업데이트
                const result = await updateMutation.mutateAsync({
                    updateApplyList: [
                        {
                            stu: '04', // 반려 (멘토링은 04)
                            mtrgReqSeq: mtrgReqSeq,
                            apprDd: null,
                        },
                    ],
                });

                if (handleMutationResult(result.resultMsg, '반려 처리가 완료되었습니다.')) {
                    setIsRejectModalOpen(false);
                    setRejectReason('');
                    invalidateQueries();
                    onRedirect();
                }
            } catch (error) {
                console.error('반려 실패:', error);
                toast({
                    title: '오류',
                    description: '반려 처리 중 오류가 발생했습니다.',
                    variant: 'destructive',
                });
            }
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.MENTORING.APPLY}>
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
                        toast({
                            title: '안내',
                            description: 'PDF 출력 대상이 준비되지 않았습니다.',
                        });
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
