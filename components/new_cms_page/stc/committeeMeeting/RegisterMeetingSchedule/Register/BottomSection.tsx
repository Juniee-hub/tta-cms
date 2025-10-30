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
        if (window.confirm('등록하시겠습니까?')) {
            //TODO: 등록 이벤트 추가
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
                        <Button width="w-[120px]" variant="navy" onClick={onClickRegisterButton} fontWeight="bold">
                            등록
                        </Button>
                    </>
                ),
            }}
        />
    );
}
