import ArchiveLibrary from '@/components/new_cms_page/3gpp/Archive/Library';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 자료실',
};
const Page = () => {
    return <ArchiveLibrary />;
};

export default Page;
