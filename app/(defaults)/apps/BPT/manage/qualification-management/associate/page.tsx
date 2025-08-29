import ManageQualificationManagementAssociate from '@/components/new_cms_page/bpt/ManageQualificationManagementAssociate';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 자격관리',
};

const Page = () => {
    return <ManageQualificationManagementAssociate />;
};

export default Page;
