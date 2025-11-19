'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';
import { useAffiliationChangeRequestDetailQuery } from '../api';
import { AFFILIATION_CHANGE_REQUEST } from '@/lib/data/iso/dropdown';
import { AffiliationChangeRequestFormValues } from './types';

const DEFAULT_EMAIL_DOMAIN = '직접입력';

const AffiliationChangeRequestDetail = () => {
    const params = useParams();
    const searchParams = useSearchParams();
    const userId = params?.id as string;
    const status = searchParams?.get('status') || '';

    // API 호출
    const { data, isLoading, isError } = useAffiliationChangeRequestDetailQuery(userId);

    const emailOptions = useMemo(() => AFFILIATION_CHANGE_REQUEST.EMAIL || [], []);

    const [formValues, setFormValues] = useState<AffiliationChangeRequestFormValues>({
        afterContact: '',
        emailFront: '',
        emailBack: '',
        emailDomain: DEFAULT_EMAIL_DOMAIN,
    });

    useEffect(() => {
        if (!data) {
            setFormValues({
                afterContact: '',
                emailFront: '',
                emailBack: '',
                emailDomain: DEFAULT_EMAIL_DOMAIN,
            });
            return;
        }

        const email = data.afterRepEmail || '';
        const [front = '', domain = ''] = email.includes('@') ? email.split('@') : [email, ''];
        const matchedDomain = domain && emailOptions.includes(domain) ? domain : DEFAULT_EMAIL_DOMAIN;

        setFormValues({
            afterContact: data.afterContact || '',
            emailFront: front,
            emailBack: matchedDomain === DEFAULT_EMAIL_DOMAIN ? domain : matchedDomain,
            emailDomain: matchedDomain,
        });
    }, [data, emailOptions]);

    const handleFormChange = (updates: Partial<AffiliationChangeRequestFormValues>) => {
        setFormValues((prev) => ({
            ...prev,
            ...updates,
        }));
    };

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
            <FormSection status={status} data={data} formValues={formValues} onFormChange={handleFormChange} emailOptions={emailOptions}>
                <BottomSection status={status} data={data} formValues={formValues} />
            </FormSection>
        </>
    );
};

export default AffiliationChangeRequestDetail;
