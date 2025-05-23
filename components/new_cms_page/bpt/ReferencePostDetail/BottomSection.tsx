import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';

const BottomSection = () => {
    const router = useRouter();
    const onDeleteRow = () => {};
    const onRegisterNew = () => {
        router.push('/reference/post-register');
    };
    return (
        <section className="mt-[34px] flex items-center justify-end gap-[12px] self-stretch">
            <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={onDeleteRow}>
                취소
            </Button>

            <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onRegisterNew}>
                등록
            </Button>
        </section>
    );
};

export default BottomSection;
