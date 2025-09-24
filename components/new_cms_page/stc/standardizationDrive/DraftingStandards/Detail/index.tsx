'use client';
import { cn } from '@/lib/utils';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import Title from '@/components/ui/new-cms/Title';
import MainTableSection from './MainTableSection';
import SideTableSection from './SideTableSection';
import BottomSection from './BottomSection';
import { useSearchParams } from 'next/navigation';

const TITLE = `표준화 추진`;

export default function DraftingStandardsDetail() {
    const styles = { ctn: `flex gap-[24px]` };
    const searchParams = useSearchParams();
    const sort = searchParams.get('sort');
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <div className={cn(styles.ctn)}>
                <MainTableSection />
                <SideTableSection />
            </div>
            <BottomSection />
        </PageContentInnerContainer>
    );
}
