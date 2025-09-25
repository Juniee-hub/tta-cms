import Title from '@/components/ui/new-cms/Title';
import TabSection from '@/components/new_cms_page/iso/MailSender/TabSection';

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <Title>메일 발송</Title>
            <TabSection />
            {children}
        </div>
    );
};

export default Layout;
