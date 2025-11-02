'use client';

import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';

interface Props {
    state: string;
}

const BottomSection = ({ state }: Props) => {
    const router = useRouter();

    const handleList = () => {
        router.push(ISE.MAIL?.SEND_MANAGEMENT || '/ise/mail/send-management');
    };

    return (
        <section className="mt-6 flex justify-center gap-3">
            <Button variant="secondary" onClick={handleList}>
                목록
            </Button>
        </section>
    );
};

export default BottomSection;

