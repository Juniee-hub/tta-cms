import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

interface Props {
    onSubmit: () => void;
    isSubmitting?: boolean;
}

const BottomSection = ({ onSubmit, isSubmitting = false }: Props) => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.GD);
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <Button width="w-[120px]" fontWeight="bold" onClick={onRedirect} type="button" disabled={isSubmitting}>
                목록
            </Button>
            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onSubmit} type="button" disabled={isSubmitting}>
                {isSubmitting ? '처리중...' : 'GD임명'}
            </Button>
        </section>
    );
};

export default BottomSection;
