import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import Title from '@/components/ui/new-cms/Title';
import EditorSection from './EditorSection';
import BottomSection from './BottomSection';

export default function ProposalWritingTip() {
    const TITLE = `표준 제안 작성요령`;
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <EditorSection />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
