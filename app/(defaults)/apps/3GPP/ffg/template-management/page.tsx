import MailTemplateManagement from '@/components/new_cms_page/3gpp/FFG/MailTemplateManagement';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 메일 템플릿 관리',
};

const page = () => {
    return <MailTemplateManagement />;
};

export default page;
