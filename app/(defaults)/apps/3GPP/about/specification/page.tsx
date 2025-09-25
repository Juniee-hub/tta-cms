import Specification from '@/components/new_cms_page/3gpp/About/Specification';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About 3GPP',
};

const Page = () => {
    return <Specification />;
};

export default Page;
