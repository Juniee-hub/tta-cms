import MailTemplateManageMentDetail from '@/components/new_cms_page/bpt/MailTemplateManageMentDetail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 메일관리',
};

const page = () => {
    return <MailTemplateManageMentDetail />;
};

export default page;
