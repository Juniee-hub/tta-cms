'use client';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';

export default function BottomSection() {
    const router = useRouter();
    function onClickListButton() {
        router.push('/stc/iprProcessing/writtenManageSubmissions');
    }
    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `start`,
                    mt: `mt-0`,
                    left: (
                        <Button width="w-[120px]" variant="default" fontWeight="bold" onClick={onClickListButton}>
                            목록
                        </Button>
                    ),
                }}
            />
        </>
    );
}
