'use client';

import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';
import { usePathname } from 'next/navigation';

const MailSendManagementDetail = () => {
    const pathname = usePathname();
    const state = pathname?.split('/').pop() || '';

    return (
        <section>
            <Title>메일발송 관리 상세</Title>
            <FormSection />
            <BottomSection state={state} />
        </section>
    );
};

export default MailSendManagementDetail;

