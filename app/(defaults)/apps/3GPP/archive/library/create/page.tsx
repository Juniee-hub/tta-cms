import ArchiveLibraryDetail from '@/components/new_cms_page/3gpp/Archive/Library/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 자료실',
};
const Page = () => {
    return <ArchiveLibraryDetail />;
};

export default Page;
