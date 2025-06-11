'use client';

import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';
import { usePathname } from 'next/navigation';

const ForumBoardDetail = () => {
    const pathname = usePathname();
    const createState = pathname?.split('/').pop() === 'create' ? 'create' : 'update';

    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>{createState === 'create' ? '포럼 관리 등록' : '포럼 관리'}</Title>
            <FormSection>
                <BottomSection state={createState} />
            </FormSection>
        </>
    );
};

export default ForumBoardDetail;

