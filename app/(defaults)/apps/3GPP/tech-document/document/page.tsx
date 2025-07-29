import TechDocument from '@/components/new_cms_page/3gpp/TechDocument/Document';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 기술문서',
};

const Page = () => {
    return <TechDocument />;
};

export default Page;
