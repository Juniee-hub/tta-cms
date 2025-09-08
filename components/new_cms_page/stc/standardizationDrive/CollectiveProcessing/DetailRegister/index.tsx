import { cn } from '@/lib/utils';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import Title from '@/components/ui/new-cms/Title';
import MainTableSection from './MainTableSection';
import SideTableSection from './SideTableSection';

const TITLE = `의견서 등록`;

export default function CollectiveProcessingDetailRegister() {
    const styles = { ctn: `flex gap-[24px]` };
    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <div className={cn(styles.ctn)}>
                <MainTableSection />
                <SideTableSection />
            </div>
        </PageContentInnerContainer>
    );
}
