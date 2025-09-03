'use client';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';

export default function BottomSection() {
    const router = useRouter();

    const styles = { ctn: `flex justify-between items-center`, innerCtn: `flex items-center gap-3` };
    const handleToList = () => {
        router.push('/stc/standardizationDrive/processTaskProposalReview');
    };

    return (
        <>
            <div className={cn(styles.ctn)}>
                <div className={cn(styles.innerCtn)}>
                    <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={handleToList}>
                        목록
                    </Button>
                </div>
            </div>
        </>
    );
}
