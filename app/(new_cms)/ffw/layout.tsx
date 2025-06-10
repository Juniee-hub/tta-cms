import Sidebar from '@/components/new_cms/common/Sidebar';

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex h-full w-full">
            <Sidebar />
            <div className="flex-1 flex-col bg-[#F7F7F7]">
                <header className="h-[69px] bg-red-500 p-[17px_20px]"></header>
                <div className="h-[47px] bg-red-300"></div>
                <div className="m-5 h-auto w-[1620px] flex-1 rounded-[10px] bg-white p-[20px_20px_40px_20px]">{children}</div>
            </div>
        </div>
    );
};

export default Layout;
