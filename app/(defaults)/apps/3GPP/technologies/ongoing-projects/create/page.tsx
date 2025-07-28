import TechnologiesOngoingProjectDetail from '@/components/new_cms_page/3gpp/Technologies/OngoingProject/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP Ongoing Projects',
};

const Page = () => {
    return <TechnologiesOngoingProjectDetail />;
};

export default Page;
