import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import BottomSection from './BottomSecion';

export default function RegisterReply() {
    const TITLE = `Q&A 등록`;
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <TableSection />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
