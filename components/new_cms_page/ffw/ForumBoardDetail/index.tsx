'use client';

import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';
import { usePathname } from 'next/navigation';

const ForumBoardDetail = () => {
    const pathname = usePathname();
    const isCreate = pathname?.split('/').pop() === 'create';

    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>포럼 관리 등록</Title>
            <FormSection>
                <BottomSection state={isCreate ? 'create' : 'update'} />
            </FormSection>
        </>
    );
};

export default ForumBoardDetail;
