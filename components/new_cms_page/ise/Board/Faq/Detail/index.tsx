'use client';

import { usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';

const BoardFaqDetail = () => {
    const pathname = usePathname();
    const state = pathname?.split('/').pop() || '';

    return (
        <section>
            <Title>FAQ 관리</Title>
            <FormSection state={state} />
            <BottomSection state={state} />
        </section>
    );
};

export default BoardFaqDetail;
