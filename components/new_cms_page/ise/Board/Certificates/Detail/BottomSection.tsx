'use client';

import { useState } from 'react';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import Button from '@/components/ui/new-cms/Button';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import StateModalContent from '@/components/new_cms_page/ise/Board/Qna/StateModalContent';
import { ISE } from '@/constants/routes';

const BottomSection = ({ adminName }: { adminName?: string }) => {
    const [isStateModalOpen, setIsStateModalOpen] = useState(false);
    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };
    const actions = {
        onStateChange: () => {
            setIsStateModalOpen(true);
        },
        onSave: () => {
            onConfirm('저장 하시겠습니까?', () => {
                setIsStateModalOpen(false);
            });
        },
    };
    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.BOARD.CERTIFICATES}>
                목록
            </LinkButton>
            <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={actions.onStateChange}>
                답변/상태 변경
            </Button>
            <ModalLayout isOpen={isStateModalOpen} onClose={() => setIsStateModalOpen(false)} title="답변/상태 변경">
                <StateModalContent onClose={() => setIsStateModalOpen(false)} onSave={actions.onSave} selectedRowAdminName={adminName || ''} />
            </ModalLayout>
        </section>
    );
};

export default BottomSection;
