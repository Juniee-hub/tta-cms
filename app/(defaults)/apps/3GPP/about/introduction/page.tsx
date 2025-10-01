import Introduction from '@/components/new_cms_page/3gpp/About/Introduction';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About 3GPP',
};

const Page = () => {
    return <Introduction />;
};

export default Page;
