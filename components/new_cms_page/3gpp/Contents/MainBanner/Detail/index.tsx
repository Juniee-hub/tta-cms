'use client';

import { usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';

const MainBannerDetail = () => {
    const fullPath = usePathname();
    const createState = fullPath?.split('/').pop() === 'create' ? 'create' : 'update';

    return (
        <>
            <Title>{createState === 'create' ? '메인 배너 관리 등록' : '메인 배너 관리'}</Title>
            <FormSection state={createState}>
                <BottomSection state={createState} />
            </FormSection>
        </>
    );
};

export default MainBannerDetail;
