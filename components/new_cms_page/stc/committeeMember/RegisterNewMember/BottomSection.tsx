'use client';
import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { BottomContainer } from '@/components/new_cms/stc/container';

export default function BottomSection() {
    const router = useRouter();

    function onClickBackButton() {
        router.back();
    }

    function onClickRegisterButton() {
        if (window.confirm('작성한 위원을 등록하시겠습니까?')) {
            //TODO: 위원 등록
        }
    }

    return (
        <BottomContainer
            variant="buttons"
            buttons={{
                justify: `between`,
                left: (
                    <Button width="w-[120px]" variant="default" fontWeight="bold" onClick={onClickBackButton}>
                        뒤로
                    </Button>
                ),
                right: (
                    <Button width="w-[120px]" variant="navy" fontWeight="bold" onClick={onClickRegisterButton}>
                        등록
                    </Button>
                ),
            }}
        />
    );
}
