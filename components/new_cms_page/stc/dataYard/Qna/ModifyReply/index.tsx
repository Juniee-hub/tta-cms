import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import BottomSection from './BottomSecion';

export default function ModifyReply() {
    const TITLE = `Q&A 수정`;
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <TableSection />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
