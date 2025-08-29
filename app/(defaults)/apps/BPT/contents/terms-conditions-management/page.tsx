import ContentsTermsConditionsManagement from '@/components/new_cms_page/bpt/ContentsTermsConditionsManagement';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 컨텐츠 관리',
};

const Page = () => {
    return <ContentsTermsConditionsManagement />;
};

export default Page;
