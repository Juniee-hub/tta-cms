'use client';

import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';
import { usePathname } from 'next/navigation';

const AdminMailReceiveDetail = () => {
    const pathname = usePathname();
    const state = pathname?.split('/').pop() || '';

    return (
        <section>
            <Title>관리자 메일 수신 상세</Title>
            <FormSection />
            <BottomSection state={state} />
        </section>
    );
};

export default AdminMailReceiveDetail;

