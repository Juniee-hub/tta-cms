'use client';

import { useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';

const AffiliationChangeRequestDetail = () => {
    const searchParams = useSearchParams();
    const state = searchParams?.get('state') || '';

    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>소속기관 변경 신청 관리</Title>
            <FormSection state={state}>
                <BottomSection state={state} />
            </FormSection>
        </>
    );
};

export default AffiliationChangeRequestDetail;
