import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';

export default function RegisterNewMember() {
    const TITLE = `위원회 활동등록`;
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <TableSection />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
