import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

const BottomSection = () => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.STATISTICS);
    };

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const actions = {
        onSave: () => {
            onConfirm('저장 하시겠습니까?', onRedirect);
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-end self-stretch">
            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onSave}>
                저장
            </Button>
        </section>
    );
};

export default BottomSection;
