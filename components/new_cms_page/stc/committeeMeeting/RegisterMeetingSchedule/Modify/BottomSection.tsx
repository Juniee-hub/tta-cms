'use client';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';

export default function BottomSection() {
    const router = useRouter();

    function onClickBackButton() {
        router.push('/stc/committeeMeeting/registerMeetingSchedule');
    }

    function onClickRegisterButton() {
        if (window.confirm('수정하시겠습니까?')) {
            //TODO: 수정 이벤트 추가
            router.push('/stc/committeeMeeting/registerMeetingSchedule');
        }
    }

    function onClickDeleteButton() {
        if (window.confirm('삭제하시겠습니까?')) {
            //TODO: 수정 이벤트 추가
            router.push('/stc/committeeMeeting/registerMeetingSchedule');
        }
    }

    return (
        <BottomContainer
            variant="buttons"
            buttons={{
                justify: `between`,
                mt: `mt-0`,
                left: (
                    <Button width="w-[120px]" variant="default" onClick={onClickBackButton} fontWeight="bold">
                        뒤로
                    </Button>
                ),
                right: (
                    <>
                        {' '}
                        <Button width="w-[120px]" variant="red" onClick={onClickDeleteButton} fontWeight="bold">
                            삭제
                        </Button>
                        <Button width="w-[120px]" variant="navy" onClick={onClickRegisterButton} fontWeight="bold">
                            수정
                        </Button>
                    </>
                ),
            }}
        />
    );
}
