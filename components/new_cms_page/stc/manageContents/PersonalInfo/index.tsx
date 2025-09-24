import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import Title from '@/components/ui/new-cms/Title';
import EditorSection from './EditorSection';
import BottomSection from './BottomSection';

export default function PersonalInfo() {
    const TITLE = `개인정보 처리방침`;
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <EditorSection />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
