'use client';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/new-cms/Button';

export default function BottomSection() {
    const router = useRouter();
    const styles = { ctn: `flex items-center justify-between`, innerClassName: `flex items-center gap-2.5` };
    function handleMoveBack() {
        router.push('/stc/committeeMeeting/registerMeetingSchedule');
    }
    function handleRegisterNew() {
        if (window.confirm('수정하시겠습니까?')) {
            //TODO: 수정 이벤트 추가
            router.push('/stc/committeeMeeting/registerMeetingSchedule');
        }
    }
    function handleDelete() {
        if (window.confirm('삭제하시겠습니까?')) {
            //TODO: 수정 이벤트 추가
            router.push('/stc/committeeMeeting/registerMeetingSchedule');
        }
    }

    return (
        <div className={cn(styles.ctn)}>
            <div className={cn(styles.innerClassName)}>
                <Button width="w-[120px]" variant="default" onClick={handleMoveBack} fontWeight="bold">
                    뒤로
                </Button>
            </div>
            <div className={cn(styles.innerClassName)}>
                <Button width="w-[120px]" variant="red" onClick={handleDelete} fontWeight="bold">
                    삭제
                </Button>
                <Button width="w-[120px]" variant="navy" onClick={handleRegisterNew} fontWeight="bold">
                    수정
                </Button>
            </div>
        </div>
    );
}
