'use client';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';

export default function BottomSection() {
    const router = useRouter();

    const styles = { ctn: `flex justify-between items-center`, innerCtn: `flex items-center gap-3` };
    function handleMoveList() {
        router.push('/stc/iprProcessing/noticeRecognition');
    }
    function handleMoveBack() {
        router.back();
    }

    return (
        <>
            <div className={cn(styles.ctn)}>
                <div className={cn(styles.innerCtn)}>
                    <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={handleMoveList}>
                        목록
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={handleMoveBack}>
                        뒤로가기
                    </Button>
                </div>
            </div>
        </>
    );
}
