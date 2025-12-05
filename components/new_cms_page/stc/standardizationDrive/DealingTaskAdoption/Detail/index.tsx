'use client';

import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import ContactOfficerSection from './ContactOfficerSection';
import TaskClassificationSection from './TaskClassificationSection';
import GeneralMattersSection from './GeneralMattersSection';
import TestCertificationSection from './TestCertificationSection';
import IntellectualPropertyRightsSection from './IntellectualPropertyRightsSection';
import AdminSection from './AdminSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { useSearchParams } from 'next/navigation';
import LoadingDialog from '@/components/common/form/Loading';

const TITLE = `표준화 추진`;

export default function DealingTaskAdoptionDetail() {
    const searchParams = useSearchParams();
    const pk = searchParams.get('pk');
    const proposeNo = searchParams.get('proposeNo');

    const {
        data: adoptTaskDetail,
        isLoading,
    } = useQuery({
        queryKey: ['standard', 'adopt-task', 'detail', pk, proposeNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/adopt-task/dtl`;
            const response = await axios.post(apiUrl, {
                pk,
                proposeNo,
                // 상세조회
                printSel: 'propose'
            });

            return response.data.body;
        },
        enabled: Boolean(pk && proposeNo)
    });

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <ContactOfficerSection adoptTaskDetail={adoptTaskDetail} />
            <TaskClassificationSection />
            <GeneralMattersSection />
            <TestCertificationSection />
            <IntellectualPropertyRightsSection />
            <AdminSection />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
