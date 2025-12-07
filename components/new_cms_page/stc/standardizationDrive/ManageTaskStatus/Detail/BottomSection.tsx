'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import { HistoryModal } from '@/components/new_cms/stc/modal';
import { BottomContainer } from '@/components/new_cms/stc/container';
import WrittenReportModal from '@/components/new_cms/stc/modal/WrittenReportModal';

export default function BottomSection() {
    const router = useRouter();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

    const onClickListButton = () => {
        router.push('/apps/STC/standardizationDrive/manageTaskStatus');
    };

    const onClickReportModalButton = () => {
        //TODO: 해당 데이터의 표준화 활동 경위서를 표출- 표준화과제가 단체표준안심의 또는 표준공고 지정이 되지 않았을 경우 해당 내용은 출력되지 않음
        setIsModalOpen(true);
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
                            <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onClickReportModalButton}>
                                표준화 활동 경위서
                            </Button>
                        </>
                    ),
                }}
            />
            {isModalOpen && <WrittenReportModal onClose={setIsModalOpen} />}
            {isHistoryModalOpen && <HistoryModal onClose={setIsHistoryModalOpen} />}
        </>
    );
}
