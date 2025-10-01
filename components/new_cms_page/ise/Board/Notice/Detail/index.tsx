'use client';

import { usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';

const BoardNoticeDetail = () => {
    const pathname = usePathname();
    const state = pathname?.split('/').pop() || '';

    return (
        <section>
            <Title>공지사항 관리</Title>
            <FormSection />
            <BottomSection state={state} />
        </section>
    );
};

export default BoardNoticeDetail;
