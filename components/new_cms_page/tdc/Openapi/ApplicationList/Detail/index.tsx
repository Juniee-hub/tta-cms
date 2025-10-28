'use client';

import Title from '@/components/ui/new-cms/Title';
import { useSearchParams } from 'next/navigation';
import BottomSection from './BottomSection';
import FormSection from './FormSection';

const OpenapiApplicationDetail = () => {
    const searchParams = useSearchParams();
    const currentState = searchParams?.get('state') || '승인';
    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>신청 목록</Title>
            <FormSection currentState={currentState}>
                <BottomSection currentState={currentState} />
            </FormSection>
        </>
    );
};

export default OpenapiApplicationDetail;
