'use client';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/new-cms/Button';

const BottomSection = () => {
    const router = useRouter();
    const styles = {
        ctn: `mt-[34px] flex items-center justify-between self-stretch`,
        innerCtn: `flex gap-2.5 items-center`,
    };

    function handleMoveList() {
        router.push('/stc/committeeMeeting/enterParticipants');
    }
    function handleDelete() {
        if (window.confirm('삭제하시겠습니까?')) {
            //TODO: 회의 정보 삭제 (확인 필요)
        }
    }
    function handleTurnBack() {
        router.refresh();
    }
    function handleModify() {
        if (window.confirm('수정하시겠습니까?')) {
            //TODO: 참석여부, 기고서 제출여부 수정
        }
    }

    return (
        <>
            <section className={cn(styles.ctn)}>
                <div className={cn(styles.innerCtn)}>
                    <Button variant="default" width="w-[120px]" fontWeight="bold" onClick={handleMoveList}>
                        목록
                    </Button>
                </div>
                <div className={cn(styles.innerCtn)}>
                    <Button variant="red" width="w-[120px]" fontWeight="bold" onClick={handleDelete}>
                        삭제
                    </Button>
                    <Button variant="blue" width="w-[120px]" fontWeight="bold" onClick={handleTurnBack}>
                        되돌리기
                    </Button>
                    <Button variant="navy" width="w-[120px]" fontWeight="bold" onClick={handleModify}>
                        수정
                    </Button>
                </div>
            </section>
        </>
    );
};

export default BottomSection;
