'use client';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';

export default function BottomSection() {
    const router = useRouter();
    function onClickListButton() {
        router.push('/stc/openSourceBoard');
    }
    function onClickModifyButton() {
        if (window.confirm('수정 하시겠습니까?')) {
            //TODO: 수정 이벤트 추가
            router.push('/stc/openSourceBoard');
        }
    }
    function onClickDeleteButton() {
        if (window.confirm('삭제 하시겠습니까?')) {
            //TODO: 삭제 이벤트 추가
            router.push('/stc/openSourceBoard');
        }
    }
    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `between`,
                    mt: `mt-0`,
                    left: (
                        <Button width="w-[120px]" variant="default" fontWeight="bold" onClick={onClickListButton}>
                            목록
                        </Button>
                    ),
                    right: (
                        <>
                            <Button width="w-[120px]" variant="red" fontWeight="bold" onClick={onClickDeleteButton}>
                                삭제
                            </Button>
                            <Button width="w-[120px]" variant="navy" fontWeight="bold" onClick={onClickModifyButton}>
                                수정
                            </Button>
                        </>
                    ),
                }}
            />
        </>
    );
}
