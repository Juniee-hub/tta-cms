import TechnologiesReleaseDetail from '@/components/new_cms_page/3gpp/Technologies/Release/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP Technology Release',
};

const Page = () => {
    return <TechnologiesReleaseDetail />;
};

export default Page;
