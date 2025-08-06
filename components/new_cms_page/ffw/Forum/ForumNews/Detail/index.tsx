'use client';

import Title from '@/components/ui/new-cms/Title';
import { usePathname, useSearchParams } from 'next/navigation';
import BottomSection from './BottomSection';
import { FormSection } from './FormSection';

const ForumNewsDetail = () => {
    const searchParams = useSearchParams();
    const state = searchParams?.get('state');
    const category = searchParams?.get('category');
    const pathname = usePathname();
    const createState = pathname?.split('/').pop() === 'create' ? 'create' : 'update';

    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>{createState === 'create' ? '포럼 소식 등록' : '포럼 소식'}</Title>
            <FormSection defaultCategory={category ?? '뉴스'} defaultLocation="국내">
                <BottomSection state={state ?? ''} />
            </FormSection>
        </>
    );
};

export default ForumNewsDetail;
