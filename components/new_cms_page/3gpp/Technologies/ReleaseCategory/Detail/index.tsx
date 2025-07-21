'use client';

import { usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';

const TechnologiesReleaseCategoryDetail = () => {
    const pathname = usePathname();
    const createState = pathname?.split('/').pop() === 'create' ? 'create' : 'update';

    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>Technologies</Title>
            <FormSection>
                <BottomSection state={createState} />
            </FormSection>
        </>
    );
};

export default TechnologiesReleaseCategoryDetail;
