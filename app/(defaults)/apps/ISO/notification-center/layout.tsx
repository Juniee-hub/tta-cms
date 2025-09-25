import Title from '@/components/ui/new-cms/Title';

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <Title>알림마당 관리</Title>
            {children}
        </div>
    );
};

export default Layout;
