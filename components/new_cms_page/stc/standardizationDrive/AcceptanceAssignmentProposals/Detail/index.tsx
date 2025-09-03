import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import Title from '@/components/ui/new-cms/Title';
import ContactOfficerSection from './ContactOfficerSection';
import TaskClassificationSection from './TaskClassificationSection';
import GeneralMattersSection from './GeneralMattersSection';
import TestCertificationSection from './TestCertificationSection';
import IntellectualPropertyRightsSection from './IntellectualPropertyRightsSection';
import AdminSection from './AdminSection';
import BottomSection from './BottomSection';

const TITLE = `표준화 추진`;

export default function AcceptanceAssignmentProposalsDetail() {
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <ContactOfficerSection />
            <TaskClassificationSection />
            <GeneralMattersSection />
            <TestCertificationSection />
            <IntellectualPropertyRightsSection />
            <AdminSection />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
