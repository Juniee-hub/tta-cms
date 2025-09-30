'use client';
import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { BottomContainer } from '@/components/new_cms/stc/container';

interface Props {
    onSubmit: () => void;
}
export default function BottomSection({ onSubmit }: Props) {
    const router = useRouter();

    function onClickCancelButton() {
        router.back();
    }

    return (
        <BottomContainer
            variant="buttons"
            buttons={{
                justify: `between`,
                mt: `mt-0`,
                left: (
                    <Button width="w-[120px]" variant="default" fontWeight="bold" onClick={onClickCancelButton}>
                        취소
                    </Button>
                ),
                right: (
                    <>
                        <Button width="w-[120px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                            검색
                        </Button>
                    </>
                ),
            }}
        />
    );
}
