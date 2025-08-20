import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

const BottomSection = () => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.MAIL_SENDER.SENT_HISTORY);
    };

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const actions = {
        onSent: () => {
            onConfirm('메일을 발송하시겠습니까?', onRedirect);
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-end justify-end self-stretch">
            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onSent}>
                메일 발송
            </Button>
        </section>
    );
};

export default BottomSection;
