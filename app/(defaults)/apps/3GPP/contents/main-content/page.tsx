import MainContent from '@/components/new_cms_page/3gpp/Contents/MainContent';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 메인 컨텐츠 관리',
};

const Page = () => {
    return <MainContent />;
};

export default Page;
