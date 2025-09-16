import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import Title from '@/components/ui/new-cms/Title';
import MainTableSection from './MainTableSection';
import SideTableSection from './SideTableSection';
import FileSection from './FileSection';
import BottomSection from './BottomSection';

const TITLE = `IPR 인지통보서`;

export default function NoticeRecognitionDetail() {
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <MainTableSection />
            <SideTableSection />
            <FileSection />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
