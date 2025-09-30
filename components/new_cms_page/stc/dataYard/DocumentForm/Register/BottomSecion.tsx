'use client';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';

export default function BottomSection() {
    const router = useRouter();
    function onClickListButton() {
        router.push('/stc/dataYard/documentForm');
    }
    function onClickRegisterButton() {
        if (window.confirm('등록 하시겠습니까?')) {
            //TODO: 등록 이벤트 추가
            router.push('/stc/dataYard/documentForm');
        }
    }
    return (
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
                        <Button width="w-[120px]" variant="navy" fontWeight="bold" onClick={onClickRegisterButton}>
                            등록
                        </Button>
                    </>
                ),
            }}
        />
    );
}
