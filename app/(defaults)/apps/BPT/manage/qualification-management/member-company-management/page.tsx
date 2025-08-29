import ManageQualificationMemberCompanyManagement from '@/components/new_cms_page/bpt/ManageQualificationMemberCompanyManagement';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 자격관리',
};
const page = () => {
    return <ManageQualificationMemberCompanyManagement />;
};

export default page;
