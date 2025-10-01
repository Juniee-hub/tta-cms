import TechnologiesOverview from '@/components/new_cms_page/3gpp/Technologies/Overview';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP Technologies Overview',
};

const Page = () => {
    return <TechnologiesOverview />;
};

export default Page;
