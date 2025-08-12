import { useRef } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

const BottomSection = () => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.DOMESTIC_CONFERENCE);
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
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.DOMESTIC_CONFERENCE}>
                목록
            </LinkButton>
            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onSave}>
                저장
            </Button>
        </section>
    );
};

export default BottomSection;
