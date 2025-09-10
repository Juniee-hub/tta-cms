import MailTemplateManagement from '@/components/new_cms_page/bpt/MailTemplateManagement';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 메일관리',
};

const page = () => {
    return <MailTemplateManagement />;
};

export default page;
