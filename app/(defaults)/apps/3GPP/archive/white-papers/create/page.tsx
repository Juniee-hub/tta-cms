import ArchiveWhitePapersDetail from '@/components/new_cms_page/3gpp/Archive/WhitePapers/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP White Papers',
};
const Page = () => {
    return <ArchiveWhitePapersDetail />;
};

export default Page;
