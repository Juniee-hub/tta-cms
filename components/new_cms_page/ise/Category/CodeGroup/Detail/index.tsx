'use client';
import { usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';

const CodeGroupDetail = () => {
    const pathname = usePathname();
    const state = pathname?.split('/').pop() || '';


    return (
        <section>
            <Title>코드그룹 상세</Title>
            <FormSection state={state} />
        </section>
    );
};

export default CodeGroupDetail;
