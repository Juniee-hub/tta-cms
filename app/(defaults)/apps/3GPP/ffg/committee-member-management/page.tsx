import CommitteeMemberManagement from '@/components/new_cms_page/3gpp/FFG/CommitteeMemberManagement';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP TTA FFG',
};

const Page = () => {
    return <CommitteeMemberManagement />;
};

export default Page;
