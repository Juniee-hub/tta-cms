import Title from '@/components/ui/new-cms/Title';
import TabSection from '@/components/new_cms_page/iso/SiteManagement/TabSection';

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <Title>사이트 관리</Title>
            <TabSection />
            {children}
        </div>
    );
};

export default Layout;
