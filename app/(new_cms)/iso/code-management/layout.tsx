import Title from '@/components/ui/new-cms/Title';
import TabSection from '@/components/new_cms_page/iso/CodeManagement/TabSection';

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <Title>코드 관리</Title>
            <TabSection />
            {children}
        </div>
    );
};

export default Layout;
