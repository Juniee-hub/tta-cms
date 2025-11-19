'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';

interface Props {
    expertId?: string;
    onPdf?: () => void;
    isPdfLoading?: boolean;
}

const BottomSection = ({ expertId, onPdf, isPdfLoading = false }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISE.MEMBER.EXPERT);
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
            onConfirm('미승인 하시겠습니까?', onRedirect);
        },
        onApprove: () => {
            onConfirm('승인 하시겠습니까?', onRedirect);
        },
        onSave: () => {
            onConfirm('저장 하시겠습니까?', () => {
                setIsRejectModalOpen(false);
                onRedirect();
            });
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.MEMBER.EXPERT}>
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
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onUnApprove}>
                    미승인
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={() => setIsRejectModalOpen(true)}>
                    반려
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onApprove}>
                    승인
                </Button>
            </div>
            <ReasonInputModal isOpen={isRejectModalOpen} onClose={() => setIsRejectModalOpen(false)} onSave={actions.onSave} />
        </section>
    );
};

export default BottomSection;
