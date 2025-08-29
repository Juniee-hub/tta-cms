import ManageQualificationManagementCooperation from '@/components/new_cms_page/bpt/ManageQualificationManagementCooperation';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 자격관리',
};
const Page = () => {
    return <ManageQualificationManagementCooperation />;
};

export default Page;
