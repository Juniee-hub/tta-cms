import ManageQualificationManagementRegular from '@/components/new_cms_page/bpt/ManageQualificationManagementRegular';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 자격관리',
};

const Page = () => {
    return <ManageQualificationManagementRegular />;
};

export default Page;
