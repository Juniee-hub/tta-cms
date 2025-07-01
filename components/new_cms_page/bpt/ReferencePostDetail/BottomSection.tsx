import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';

const BottomSection = () => {
    const router = useRouter();
    const onCancledRegister = () => {
        router.push('/bpt/reference');
    };
    const onRegisterNew = () => {
        const isConfirmed = window.confirm('등록 하시겠습니까?');
        if (isConfirmed) {
            //TODO:게시글 등록, 등록 후 목록 페이지 이동
        }
    };
    return (
        <section className="mt-[34px] flex items-center justify-end gap-[12px] self-stretch">
            <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={onCancledRegister}>
                취소
            </Button>

            <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onRegisterNew}>
                등록
            </Button>
        </section>
    );
};

export default BottomSection;
