'use client';

import { useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';

const MemberDetail = () => {
    const searchParams = useSearchParams();
    const state = searchParams?.get('state') || '';

    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>회원관리</Title>
            <FormSection state={state}>
                <BottomSection state={state} />
            </FormSection>
        </>
    );
};

export default MemberDetail;
