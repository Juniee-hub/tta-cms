import TechnologiesOngoingProject from '@/components/new_cms_page/3gpp/Technologies/OngoingProject';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP Ongoing Projects',
};

const Page = () => {
    return <TechnologiesOngoingProject />;
};

export default Page;
