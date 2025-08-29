import ManageQualificationManagementAll from '@/components/new_cms_page/bpt/ManageQualificationManagementAll';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 자격관리',
};

const Page = () => {
    return <ManageQualificationManagementAll />;
};

export default Page;
