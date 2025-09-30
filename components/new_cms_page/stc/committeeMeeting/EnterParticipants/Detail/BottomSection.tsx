'use client';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';

const BottomSection = () => {
    const router = useRouter();

    function onClickListButton() {
        router.push('/stc/committeeMeeting/enterParticipants');
    }
    function onClickDeleteButton() {
        if (window.confirm('삭제하시겠습니까?')) {
            //TODO: 회의 정보 삭제 (확인 필요)
        }
    }
    function onClickBackButton() {
        router.refresh();
    }
    function onClickModifyButton() {
        if (window.confirm('수정하시겠습니까?')) {
            //TODO: 참석여부, 기고서 제출여부 수정
        }
    }

    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `between`,
                    left: (
                        <Button variant="default" width="w-[120px]" fontWeight="bold" onClick={onClickListButton}>
                            목록
                        </Button>
                    ),
                    right: (
                        <>
                            {' '}
                            <Button variant="red" width="w-[120px]" fontWeight="bold" onClick={onClickDeleteButton}>
                                삭제
                            </Button>
                            <Button variant="blue" width="w-[120px]" fontWeight="bold" onClick={onClickBackButton}>
                                되돌리기
                            </Button>
                            <Button variant="navy" width="w-[120px]" fontWeight="bold" onClick={onClickModifyButton}>
                                수정
                            </Button>
                        </>
                    ),
                }}
            />
        </>
    );
};

export default BottomSection;
