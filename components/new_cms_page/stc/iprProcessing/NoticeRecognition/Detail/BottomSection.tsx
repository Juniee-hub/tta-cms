'use client';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';

export default function BottomSection() {
    const router = useRouter();
    const styles = { ctn: `flex justify-between items-center`, innerCtn: `flex items-center gap-3` };
    const handleToList = () => {
        router.push('/stc/iprProcessing/writtenCommitment');
    };

    const handleSave = () => {
        //TODO: - 관련 제안서,표준화과제,표준공고의 IPR 유무 상태값 변경 후 해당 제안서,표준화과제,표준공고는 IPR 확약서 미제출로 확인 가능
    };
    return (
        <>
            <div className={cn(styles.ctn)}>
                <div className={cn(styles.innerCtn)}>
                    <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={handleToList}>
                        목록
                    </Button>
                </div>
                <div className={cn(styles.innerCtn)}>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSave}>
                        접수확인
                    </Button>
                </div>
            </div>
        </>
    );
}
