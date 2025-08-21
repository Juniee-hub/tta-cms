'use client';

import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';
import { useSearchParams } from 'next/navigation';

const OpenapiApplicationDetail = () => {
    const searchParams = useSearchParams();
    const currentState = searchParams?.get('state') || '승인';
    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>신청 목록</Title>
            <FormSection currentState={currentState} />
            <BottomSection currentState={currentState} />
        </>
    );
};

export default OpenapiApplicationDetail;
