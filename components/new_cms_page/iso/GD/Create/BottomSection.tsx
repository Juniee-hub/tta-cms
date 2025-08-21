import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

const BottomSection = () => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.GD);
    };

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const actions = {
        onCreate: () => {
            onConfirm('GD 임명 하시겠습니까?', onRedirect);
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <Button width="w-[120px]" fontWeight="bold" onClick={onRedirect}>
                목록
            </Button>
            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onCreate}>
                GD임명
            </Button>
        </section>
    );
};

export default BottomSection;
