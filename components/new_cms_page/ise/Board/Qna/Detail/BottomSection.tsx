'use client';

import { useState } from 'react';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import Button from '@/components/ui/new-cms/Button';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import StateModalContent from '@/components/new_cms_page/ise/Board/Qna/StateModalContent';
import { ISE } from '@/constants/routes';

interface Props {
    adminName?: string;
    boardId?: string | number;
    existingAnswer?: string;
    answerId?: number;
}

const BottomSection = ({ adminName, boardId, existingAnswer, answerId }: Props) => {
    const [isStateModalOpen, setIsStateModalOpen] = useState(false);

    const actions = {
        onStateChange: () => {
            setIsStateModalOpen(true);
        },
        onSave: () => {
            setIsStateModalOpen(false);
            // 쿼리 무효화로 데이터 갱신 (window.location.reload() 대신)
            // StateModalContent에서 이미 쿼리 무효화를 처리하므로 여기서는 모달만 닫음
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.BOARD.QNA}>
                목록
            </LinkButton>
            <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={actions.onStateChange}>
                답변/상태 변경
            </Button>
            <ModalLayout isOpen={isStateModalOpen} onClose={() => setIsStateModalOpen(false)} title="답변/상태 변경">
                <StateModalContent
                    onClose={() => setIsStateModalOpen(false)}
                    onSave={actions.onSave}
                    selectedRowAdminName={adminName || ''}
                    boardId={boardId}
                    existingAnswer={existingAnswer}
                    answerId={answerId}
                />
            </ModalLayout>
        </section>
    );
};

export default BottomSection;
