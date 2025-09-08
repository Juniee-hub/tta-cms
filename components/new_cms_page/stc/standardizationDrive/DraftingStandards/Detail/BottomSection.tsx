'use client';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import HistoryModal from '@/components/new_cms/stc/modal/HistoryModal';

export default function BottomSection() {
    const router = useRouter();
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
    const styles = { ctn: `flex justify-between items-center`, innerCtn: `flex items-center gap-3` };
    const handleToList = () => {
        router.push('/stc/standardizationDrive/draftingStandards');
    };
    const handleOpenHistoryModal = () => {
        setIsHistoryModalOpen(true);
    };
    const handleDraftDone = () => {
        //TODO: 클릭 시 해당 데이터의 상태값 초안작성완료 변경 기능
    };

    const handleSave = () => {
        if (window.confirm('저장 하시겠습니까?')) {
            //TODO: 입력된 데이터 저장 (상태값 변경 X)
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
                </div>
                <div className={cn(styles.innerCtn)}>
                    <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={handleDraftDone}>
                        초안작성완료
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSave}>
                        저장
                    </Button>
                </div>
            </div>

            {isHistoryModalOpen && <HistoryModal onClose={setIsHistoryModalOpen} />}
        </>
    );
}
