'use client';

import { usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';

const MailSendFormDetail = () => {
    const pathname = usePathname();
    const state = pathname?.split('/').pop() || '';

    return (
        <section>
            <Title>메일발송 폼 관리</Title>
            <FormSection />
            <BottomSection state={state} />
        </section>
    );
};

export default MailSendFormDetail;
