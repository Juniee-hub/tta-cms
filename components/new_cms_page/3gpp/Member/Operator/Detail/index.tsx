'use client';

import FormSection from '@/components/new_cms_page/3gpp/Member/Operator/Detail/FormSection';
import BottomSection from '@/components/new_cms_page/3gpp/Member/Operator/Detail/BottomSection';
import Title from '@/components/ui/new-cms/Title';
import { usePathname, useSearchParams } from 'next/navigation';

const MemberOperatorDetail = () => {
    const searchParams = useSearchParams();
    const state = searchParams?.get('state');
    const type = searchParams?.get('type');
    const pathname = usePathname();
    const createState = pathname?.split('/').pop() === 'create' ? 'create' : 'update';

    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>{createState === 'create' ? '3GPP 회원 관리 등록' : '3GPP 회원 관리'}</Title>
            <FormSection defaultType={type} defaultState={state}>
                <BottomSection state={createState} />
            </FormSection>
        </>
    );
};

export default MemberOperatorDetail;
