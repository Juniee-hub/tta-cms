import TechnologiesRelease from '@/components/new_cms_page/3gpp/Technologies/Release';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP Technology Release',
};

const Page = () => {
    return <TechnologiesRelease />;
};

export default Page;
