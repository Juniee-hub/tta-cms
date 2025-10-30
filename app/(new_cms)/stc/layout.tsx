import { cn } from '@/lib/utils';
import Sidebar from '@/components/new_cms/stc/sidebar/Sidebar';
import UserStatusBar from '@/components/ui/new-cms/UserStatusBar';
import BreadCrumble from '@/components/ui/new-cms/BreadCrumble';
import PageContentContainer from '@/components/new_cms/stc/container/PageContentContainer';
import { stcTree } from '@/constants/breadCrumble';

const Layout = ({ children }: { children: React.ReactNode }) => {
    const styles = { ctn: `flex h-full w-full`, innerCtn: `flex-1 bg-[#F7F7F7]  pl-[260px]` };

    return (
        <div className={cn(styles.ctn)}>
            <Sidebar />
            <div className={cn(styles.innerCtn)}>
                <UserStatusBar />
                <BreadCrumble data={stcTree} domain="stc" />
                <PageContentContainer>{children}</PageContentContainer>
            </div>
        </div>
    );
};

export default Layout;
