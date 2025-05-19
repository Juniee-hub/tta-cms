'use client';

import FormSection from '@/components/new_cms_page/ffw/BoardNoticeDetail/FormSection';
import BottomSection from '@/components/new_cms_page/ffw/BoardNoticeDetail/BottomSection';
import Title from '@/components/ui/new-cms/Title';
import { usePathname } from 'next/navigation';

const BoardNoticeDetail = () => {
    const pathname = usePathname();
    const createState = pathname?.split('/').pop() === 'create' ? 'create' : 'update';

    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>{createState === 'create' ? '공지사항 등록' : '공지사항'}</Title>
            <FormSection state={createState}>
                <BottomSection state={createState} />
            </FormSection>
        </>
    );
};

export default BoardNoticeDetail;
