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

    // 목록에서는 loginId만 내려오므로 userId를 loginId로 대체
    const userId = (params?.id as string) || searchParams?.get('userId') || '';
    const loginId = searchParams?.get('loginId') || userId;
    const status = searchParams?.get('status') || '';

    console.log('🔍 Detail 페이지 - loginId:', loginId, 'status:', status);

    // API 호출 - loginId가 있을 때만 활성화
    const { data, isLoading, isError } = useAffiliationChangeRequestDetailQuery(userId, !!userId);

    const emailOptions = useMemo(() => AFFILIATION_CHANGE_REQUEST.EMAIL || [], []);

    const [formValues, setFormValues] = useState<AffiliationChangeRequestFormValues>({
        afterContact: '',
        emailFront: '',
        emailBack: '',
        emailDomain: DEFAULT_EMAIL_DOMAIN,
    });

    useEffect(() => {
        console.log('📦 API 데이터:', data);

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

    // userId가 없을 때
    if (!userId) {
        return (
            <>
                <Title>소속기관 변경 신청 관리</Title>
                <div className="mt-6 text-center text-red-500">사용자 ID를 찾을 수 없습니다.</div>
            </>
        );
    }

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