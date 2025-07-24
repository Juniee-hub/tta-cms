import TechnologiesReleaseCategory from '@/components/new_cms_page/3gpp/Technologies/ReleaseCategory';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP Technology Release Category',
};

const Page = () => {
    return <TechnologiesReleaseCategory />;
};

export default Page;
