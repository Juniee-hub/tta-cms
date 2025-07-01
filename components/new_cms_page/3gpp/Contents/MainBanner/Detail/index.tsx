'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';

const MainBannerDetail = () => {
    const searchParams = useSearchParams();
    const visible = searchParams?.get('visible');
    const alignment = searchParams?.get('alignment');
    const pathname = usePathname();
    const createState = pathname?.split('/').pop() === 'create' ? 'create' : 'update';

    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>{createState === 'create' ? '메인 배너 관리 등록' : '메인 배너 관리'}</Title>
            <FormSection visible={visible} alignment={alignment} state={createState}>
                <BottomSection state={createState} />
            </FormSection>
        </>
    );
};

export default MainBannerDetail;
