'use client';

import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISO } from '@/constants/routes';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface Props {
    state: string;
}

const BottomSection = ({ state }: Props) => {
    const [isApproved, isUnApproved] = [state === '승인', state === '미승인'];
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.MEMBER);
    };

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const actions = {
        onUpdate: () => {
            onConfirm('수정 하시겠습니까?', onRedirect);
        },
        onStop: () => {
            onConfirm('정지 하시겠습니까?', onRedirect);
        },
        onApprove: () => {
            onConfirm('승인 하시겠습니까?', onRedirect);
        },
        onReject: () => {
            onConfirm('저장 하시겠습니까?', () => {
                setIsRejectModalOpen(false);
            });
        },
    };

    const randerComponents = () => {
        if (isApproved) {
            return (
                <div className="flex gap-3">
                    <Button width="w-[120px]" fontWeight="bold" onClick={actions.onStop}>
                        정지
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onUpdate}>
                        수정
                    </Button>
                </div>
            );
        }

        if (isUnApproved) {
            return (
                <div className="flex gap-3">
                    <Button width="w-[120px]" fontWeight="bold" onClick={() => setIsRejectModalOpen(true)}>
                        반려
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onApprove}>
                        승인
                    </Button>
                </div>
            );
        }
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={'#'} onClick={() => router.back()}>
                    목록
                </LinkButton>
            </div>
            {randerComponents()}
            <ReasonInputModal isOpen={isRejectModalOpen} onClose={() => setIsRejectModalOpen(false)} onSave={actions.onReject} />
        </section>
    );
};

export default BottomSection;
