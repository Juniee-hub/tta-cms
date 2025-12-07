'use client';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import { HistoryModal } from '@/components/new_cms/stc/modal';
import { BottomContainer } from '@/components/new_cms/stc/container';

export default function BottomSection() {
    const router = useRouter();
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
    const styles = { ctn: `flex justify-between items-center`, innerCtn: `flex items-center gap-3` };
    const onClickListButton = () => {
        router.push('/apps/STC/standardizationDrive/collectiveProcessing');
    };
    const onClickModifyButton = () => {
        if (window.confirm('저장 하시겠습니까?')) {
            //TODO: 입력된 데이터 저장 기능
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
                        <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickListButton}>
                            목록으로
                        </Button>
                    ),
                    right: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickModifyButton}>
                                수정
                            </Button>
                        </>
                    ),
                }}
            />

            {isHistoryModalOpen && <HistoryModal onClose={setIsHistoryModalOpen} />}
        </>
    );
}
