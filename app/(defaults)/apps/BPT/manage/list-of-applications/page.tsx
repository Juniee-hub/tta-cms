import ManageListOfApplications from '@/components/new_cms_page/bpt/ManageListOfApplications';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 신청 현황',
};

const Page = () => {
    return <ManageListOfApplications />;
};

export default Page;
