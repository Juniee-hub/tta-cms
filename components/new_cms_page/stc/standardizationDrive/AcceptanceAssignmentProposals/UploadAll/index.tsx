'use client';
import { useState } from 'react';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import Title from '@/components/ui/new-cms/Title';
import MaintenanceSection from './MaintenanceSection';
import TechnicalSpecificationSection from './TechnicalSpecificationSection';
import BottomSection from './BottomSection';

const TITLE = `과제제안접수처리`;

export default function AcceptanceAssignmentProposalsUploadAll() {
    const [isError, setIsError] = useState(true);
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <MaintenanceSection />
            <TechnicalSpecificationSection />
            <BottomSection isError={isError} />
        </PageContentInnerContainer>
    );
}
