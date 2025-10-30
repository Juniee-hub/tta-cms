import { cn } from '@/lib/utils';
import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import MainTableSection from './MainTableSection';
import SideTableSection from './SideTableSection';
import BottomSection from './BottomSection';
import DraftDetail from '../DraftDetail';

const TITLE = `IPR 확약서 제출관리`;

export default function WrittenManageSubmissionsDetail() {
    const styles = { ctn: `flex flex-col gap-[80px]`, innerCtn: `flex gap-[24px]` };
    return (
        <div className={cn(styles.ctn)}>
            <PageContentInnerContainer>
                <Title>{TITLE}</Title>
                <div className={cn(styles.innerCtn)}>
                    <MainTableSection />
                    <SideTableSection />
                </div>
                <BottomSection />
            </PageContentInnerContainer>
            <DraftDetail />
        </div>
    );
}
