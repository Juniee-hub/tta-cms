'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';

const TermListDetail = () => {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const createState = pathname?.split('/').pop() === 'create' ? 'create' : 'update';

    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>용어관리</Title>
            <FormSection state={createState} />
        </>
    );
};

export default TermListDetail;
