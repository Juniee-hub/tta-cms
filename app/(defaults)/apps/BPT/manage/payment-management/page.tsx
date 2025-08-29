import ManagePaymentManagement from '@/components/new_cms_page/bpt/ManagePaymentManagement';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 납입관리',
};

const Page = () => {
    return <ManagePaymentManagement />;
};

export default Page;
