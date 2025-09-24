import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export default function DraftDetail() {
    const TITLE = `IPR 확약서 제출관리`;
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <TableSection />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
