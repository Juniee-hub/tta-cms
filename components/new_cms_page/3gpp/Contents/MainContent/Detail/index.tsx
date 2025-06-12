'use client';

import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';
import { usePathname, useSearchParams } from 'next/navigation';

const MainContentDetail = () => {
    const searchParams = useSearchParams();
    const visible = searchParams?.get('visible');
    const pathname = usePathname();
    const createState = pathname?.split('/').pop() === 'create' ? 'create' : 'update';

    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>{createState === 'create' ? '컨텐츠 관리 등록' : '컨텐츠 관리'}</Title>
            <FormSection visible={visible} state={createState}>
                <BottomSection state={createState} />
            </FormSection>
        </>
    );
};

export default MainContentDetail;
