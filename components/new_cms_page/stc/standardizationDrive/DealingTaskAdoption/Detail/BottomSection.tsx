'use client';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import { AddRequestModal, HistoryModal, PrintModal } from '@/components/new_cms/stc/modal';
import { BottomContainer } from '@/components/new_cms/stc/container';

export default function BottomSection() {
    const router = useRouter();
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
    const [isAddRequestModalOpen, setIsAddRequestModalOpen] = useState(false);
    const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
    const styles = { ctn: `flex justify-between items-center`, innerCtn: `flex items-center gap-3` };
    const onClickListButton = () => {
        router.push('/stc/standardizationDrive/dealingTaskAdoption');
    };
    const onOpenPrintModal = () => {
        setIsPrintModalOpen(true);
    };
    const onOpenHistoryModal = () => {
        setIsHistoryModalOpen(true);
    };
    const onClickReviewResultButton = () => {
        //TODO: 해당 제안서의 작성된 검토결과서 조회 페이지 이동 기능
    };

    const onClickSaveButton = () => {
        if (window.confirm('저장 하시겠습니까?')) {
            //TODO: 저장 (연락책임자, 관리자용(신청방법) 저장용으로 상태값 변경 X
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
                            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={onOpenHistoryModal}>
                                이력관리
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={onOpenPrintModal}>
                                일괄출력
                            </Button>
                        </>
                    ),
                    right: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={onClickReviewResultButton}>
                                검토결과서
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                                저장
                            </Button>
                        </>
                    ),
                }}
            />

            {isAddRequestModalOpen && <AddRequestModal onClose={setIsAddRequestModalOpen} />}
            {isHistoryModalOpen && <HistoryModal onClose={setIsHistoryModalOpen} />}
            {isPrintModalOpen && <PrintModal onClose={setIsPrintModalOpen} />}
        </>
    );
}
