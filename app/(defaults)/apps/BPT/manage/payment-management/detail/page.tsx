import ManagePaymentManagementDetail from '@/components/new_cms_page/bpt/ManagePaymentManagementDetail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 납입관리',
};
const page = () => {
    return <ManagePaymentManagementDetail />;
};

export default page;
