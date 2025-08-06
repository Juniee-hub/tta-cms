import TechDocumentDetail from '@/components/new_cms_page/3gpp/TechDocument/Document/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 기술문서',
};

const Page = () => {
    return <TechDocumentDetail />;
};

export default Page;
