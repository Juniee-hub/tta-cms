import MainContentDetail from '@/components/new_cms_page/3gpp/Contents/MainContent/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 메인 컨텐츠 관리',
};

const Page = () => {
    return <MainContentDetail />;
};

export default Page;
