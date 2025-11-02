'use client';

import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { TDC } from '@/constants/routes';

interface Props {
    state: string;
}

const BottomSection = ({ state }: Props) => {
    const router = useRouter();

    const handleList = () => {
        router.push(TDC.MAIL?.ADMIN_MAIL_RECEIVE || '/apps/TDC/mail/admin-mail-receive');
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

