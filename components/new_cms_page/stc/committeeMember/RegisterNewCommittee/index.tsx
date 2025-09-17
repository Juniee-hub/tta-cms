import Title from '@/components/ui/new-cms/Title';
import AccordionSection from './AccordionSection';
import TableSection from './TableSection';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
export default function RegisterNewCommittee() {
    const TITLE = `위원회/위원`;
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <div className="flex items-start gap-[24px]">
                <AccordionSection />
                <TableSection />
            </div>
        </PageContentInnerContainer>
    );
}
