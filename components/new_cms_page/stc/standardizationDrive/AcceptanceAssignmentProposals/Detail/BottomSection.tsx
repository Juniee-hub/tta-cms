'use client';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import AddRequestModal from '@/components/new_cms/stc/modal/AddRequestModal';
import HistoryModal from '@/components/new_cms/stc/modal/HistoryModal';
import PrintModal from '@/components/new_cms/stc/modal/PrintModal';

export default function BottomSection() {
    const router = useRouter();
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
    const [isAddRequestModalOpen, setIsAddRequestModalOpen] = useState(false);
    const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
    const styles = { ctn: `flex justify-between items-center`, innerCtn: `flex items-center gap-3` };
    const handleToList = () => {
        router.push('/stc/standardizationDrive/acceptanceAssignmentProposals');
    };
    const handleAddRequest = () => {
        setIsAddRequestModalOpen(true);
    };
    const handleOpenPrintModal = () => {
        setIsPrintModalOpen(true);
    };
    const handleOpenHistoryModal = () => {
        setIsHistoryModalOpen(true);
    };
    const handleDelete = () => {
        if (window.confirm('삭제하시겠습니까?')) {
            //TODO: 해당 데이터 삭제
        }
    };
    const handleRegister = () => {
        if (window.confirm('접수 하시겠습니까?')) {
            //TODO: 해당 제안서의 상태값 ‘접수’ 상태값으로 변경- ( 과제제안 검토 처리 에서 해당 데이터 확인 가능)
        }
    };
    const handleSave = () => {
        if (window.confirm('저장 하시겠습니까?')) {
            //TODO: 저장 (연락책임자, 관리자용(신청방법) 저장용으로 상태값 변경 X
        }
    };
    return (
        <>
            <div className={cn(styles.ctn)}>
                <div className={cn(styles.innerCtn)}>
                    <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={handleToList}>
                        목록
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={handleOpenHistoryModal}>
                        이력관리
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={handleOpenPrintModal}>
                        일괄출력
                    </Button>
                </div>
                <div className={cn(styles.innerCtn)}>
                    <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={handleDelete}>
                        삭제
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={handleAddRequest}>
                        보완요청
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="bgBlue" onClick={handleRegister}>
                        접수
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSave}>
                        저장
                    </Button>
                </div>
            </div>
            {isAddRequestModalOpen && <AddRequestModal onClose={setIsAddRequestModalOpen} />}
            {isHistoryModalOpen && <HistoryModal onClose={setIsHistoryModalOpen} />}
            {isPrintModalOpen && <PrintModal onClose={setIsPrintModalOpen} />}
        </>
    );
}
