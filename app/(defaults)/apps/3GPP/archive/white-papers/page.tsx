import ArchiveWhitePapers from '@/components/new_cms_page/3gpp/Archive/WhitePapers';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP White Papers',
};
const Page = () => {
    return <ArchiveWhitePapers />;
};

export default Page;
