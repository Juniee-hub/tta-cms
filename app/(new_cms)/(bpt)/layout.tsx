import Sidebar from '@/components/new_cms/common/Sidebar';
import UserStatusBar from '@/components/ui/new-cms/UserStatusBar';
import BreadCrumble from '@/components/ui/new-cms/BreadCrumble';
import TemporaryNavbar from '@/components/ui/new-cms/TemporaryNavbar';

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex h-full w-full">
            <Sidebar />

            <div className="flex-1 flex-col bg-[#F7F7F7]">
                {/* <TemporaryNavbar /> */}
                <UserStatusBar />
                <BreadCrumble />
                <div className="m-5 h-auto w-[1620px] flex-1 rounded-[10px] bg-white p-[20px_20px_40px_20px] shadow-[0px_4px_10px_0px_rgba(0,0,0,0.1)]">{children}</div>
            </div>
        </div>
    );
};

export default Layout;
