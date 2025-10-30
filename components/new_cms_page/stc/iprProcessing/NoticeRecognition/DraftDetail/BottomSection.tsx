'use client';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';

export default function BottomSection() {
    const router = useRouter();
    function onClickListButton() {
        router.push('/stc/iprProcessing/noticeRecognition');
    }
    function onClickBackButton() {
        router.back();
    }

    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `between`,
                    mt: `mt-0`,
                    left: (
                        <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickListButton}>
                            목록
                        </Button>
                    ),
                    right: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickBackButton}>
                                뒤로가기
                            </Button>
                        </>
                    ),
                }}
            />
        </>
    );
}
