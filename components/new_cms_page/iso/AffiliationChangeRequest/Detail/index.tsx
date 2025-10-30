'use client';

import { useParams, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';
import { useAffiliationChangeRequestDetailQuery } from '../api';

const AffiliationChangeRequestDetail = () => {
    const params = useParams();
    const searchParams = useSearchParams();
    const userId = params?.id as string;
    const status = searchParams?.get('status') || '';

    // API 호출
    const { data, isLoading, isError } = useAffiliationChangeRequestDetailQuery(userId);

    if (isLoading) {
        return (
            <>
                <Title>소속기관 변경 신청 관리</Title>
                <div className="mt-6 text-center">로딩 중...</div>
            </>
        );
    }

    if (isError) {
        return (
            <>
                <Title>소속기관 변경 신청 관리</Title>
                <div className="mt-6 text-center text-red-500">데이터를 불러오는 중 오류가 발생했습니다.</div>
            </>
        );
    }

    return (
        <>
            <Title>소속기관 변경 신청 관리</Title>
            <FormSection status={status} data={data}>
                <BottomSection status={status} data={data} />
            </FormSection>
        </>
    );
};

export default AffiliationChangeRequestDetail;
