'use client';
import Title from '@/components/ui/new-cms/Title';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import TableSection from './TableSection';

export default function ManageCommitteeHistoryList() {
    const TITLE = `위원회 조직 이력 관리`;
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <TableSection />
        </PageContentInnerContainer>
    );
}
