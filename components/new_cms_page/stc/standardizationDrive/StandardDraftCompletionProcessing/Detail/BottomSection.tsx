'use client';
import { BottomContainer } from '@/components/new_cms/stc/container';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import { HistoryModal } from '@/components/new_cms/stc/modal';

export default function BottomSection() {
    const router = useRouter();
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
    const onClickListButton = () => {
        router.push('/stc/standardizationDrive/standardDraftCompletionProcessing');
    };
    const onOpenHistoryModal = () => {
        setIsHistoryModalOpen(true);
    };

    const onClickSaveButton = () => {
        if (window.confirm('저장 하시겠습니까?')) {
            //TODO: 입력된 데이터 저장 (상태값 변경 X)
        }
    };
    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `between`,
                    mt: `mt-0`,
                    left: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickListButton}>
                                목록
                            </Button>
                        </>
                    ),
                    right: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={onOpenHistoryModal}>
                                이력관리
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                                저장
                            </Button>
                        </>
                    ),
                }}
            />

            {isHistoryModalOpen && <HistoryModal onClose={setIsHistoryModalOpen} />}
        </>
    );
}
