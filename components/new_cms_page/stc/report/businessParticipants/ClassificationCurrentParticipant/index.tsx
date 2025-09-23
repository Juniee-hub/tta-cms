'use client';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import EditorArea from '@/components/new_cms/stc/feature/EditorArea';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';

const TITLE = `참가구분별/업체구분별 참가현황`;

const ClassificationCurrentParticipant = () => {
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <EditorArea />
            <TableSection />
        </PageContentInnerContainer>
    );
};

export default ClassificationCurrentParticipant;
