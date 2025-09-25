import ContributionManagement from '@/components/new_cms_page/3gpp/FFG/ContributionManagement';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 분담금 운영관리',
};

const Page = () => {
    return <ContributionManagement />;
};

export default Page;
