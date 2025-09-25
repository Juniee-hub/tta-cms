import TechnologiesReleaseTimeline from '@/components/new_cms_page/3gpp/Technologies/ReleaseTimeline';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP Technologies Release Timeline',
};
const Page = () => {
    return <TechnologiesReleaseTimeline />;
};

export default Page;
