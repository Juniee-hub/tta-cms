'use client';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';

export default function BottomSection() {
    const router = useRouter();

    const styles = { ctn: `flex justify-between items-center`, innerCtn: `flex items-center gap-3` };
    const onClickListButton = () => {
        router.push('/apps/STC/standardizationDrive/processTaskProposalReview');
    };

    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `start`,
                    mt: `mt-0`,
                    left: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickListButton}>
                                목록
                            </Button>
                        </>
                    ),
                }}
            />
        </>
    );
}
