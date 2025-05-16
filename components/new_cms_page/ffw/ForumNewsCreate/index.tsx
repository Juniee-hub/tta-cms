'use client';

import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';
import { useSearchParams } from 'next/navigation';

const ForumNewsCreate = () => {
    const searchParams = useSearchParams();
    const state = searchParams?.get('state');
    const category = searchParams?.get('category');

    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>포럼 소식 등록</Title>
            <FormSection defaultCategory={category ?? ''} defaultLocation="국내">
                <BottomSection state={state ?? ''} />
            </FormSection>
        </>
    );
};

export default ForumNewsCreate;
