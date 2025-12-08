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
import { useSearchParams } from 'next/navigation';
import axios from '@/lib/axios';

const TITLE = `표준화 추진`;

export default function AcceptanceAssignmentProposalsDetail() {
    const searchParams = useSearchParams();
    const pk = searchParams.get('pk') || '' as string;
    const proposeNo = searchParams.get('proposeNo') || '' as string;

    const {
        data: proposalDetail,
    } = useQuery({
        queryKey: ['standard', 'submit-proposal', 'detail', pk, proposeNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/submit-proposal/dtl`;
            const response = await axios.post(apiUrl, {
                pk,
                proposeNo,
                // 상세조회
                printSel: 'propose'
            });

            return response.data.body;
        },
    });

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <ContactOfficerSection pk={pk} proposeNo={proposeNo} proposalDetail={proposalDetail} />
            <TaskClassificationSection />
            <GeneralMattersSection />
            <TestCertificationSection />
            <IntellectualPropertyRightsSection />
            <AdminSection />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
