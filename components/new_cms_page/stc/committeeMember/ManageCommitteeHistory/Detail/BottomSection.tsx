'use client';
import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { BottomContainer } from '@/components/new_cms/stc/container';

export default function BottomSection() {
    const router = useRouter();

    function onClickBackButton() {
        router.back();
    }

    function onClickDeleteButton() {
        if (window.confirm('삭제 하시겠습니까?')) {
            //TODO: 선택 항목 삭제
        }
    }

    return (
        <BottomContainer
            variant="buttons"
            buttons={{
                justify: `between`,
                mt: `mt-0`,
                left: (
                    <Button width="w-[120px]" variant="default" fontWeight="bold" onClick={onClickBackButton}>
                        돌아가기
                    </Button>
                ),
                right: (
                    <>
                        <Button width="w-[120px]" variant="red" fontWeight="bold" onClick={onClickDeleteButton}>
                            삭제
                        </Button>
                    </>
                ),
            }}
        />
    );
}
