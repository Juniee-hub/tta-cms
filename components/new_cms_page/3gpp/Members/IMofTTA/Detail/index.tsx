'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';

const IMofTTADetail = () => {
    const searchParams = useSearchParams();
    const visible = searchParams?.get('visible');
    const pathname = usePathname();
    const createState = pathname?.split('/').pop() === 'create' ? 'create' : 'update';

    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>{createState === 'create' ? '3GPP Members 등록' : '3GPP Members'}</Title>
            <FormSection visible={visible} state={createState}>
                <BottomSection state={createState} />
            </FormSection>
        </>
    );
};

export default IMofTTADetail;
