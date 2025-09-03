'use client';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import Title from '@/components/ui/new-cms/Title';
import NameSection from './NameSection';
import ResultSection from './ResultSection';
import InfoSection from './InfoSection';
import BottomSection from './BottomSection';
import { useSearchParams } from 'next/navigation';

const TITLE = `제안검토결과작성`;

export default function ProcessTaskProposalReviewDetail() {
    const searchParams = useSearchParams();
    const propel = searchParams.get(' propel');
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <NameSection />
            <ResultSection propel={propel} />
            <InfoSection />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
