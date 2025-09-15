'use client';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';

export default function BottomSection() {
    const router = useRouter();
    const styles = { ctn: `flex justify-between items-center`, innerCtn: `flex items-center gap-3` };
    const handleToList = () => {
        router.push('/stc/standardizationDrive/dealingTaskAdoption');
    };

    const handleSave = () => {
        if (window.confirm('저장 하시겠습니까?')) {
            //TODO: 저장 이벤트 추가
        }
    };
    return (
        <>
            <div className={cn(styles.ctn)}>
                <div className={cn(styles.innerCtn)}>
                    <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={handleToList}>
                        목록보기
                    </Button>
                </div>
                <div className={cn(styles.innerCtn)}>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSave}>
                        저장
                    </Button>
                </div>
            </div>
        </>
    );
}
