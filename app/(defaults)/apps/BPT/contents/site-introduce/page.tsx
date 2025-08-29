import ContentsSiteIntroduce from '@/components/new_cms_page/bpt/ContentsSiteIntroduce';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 컨텐츠 관리',
};

const Page = () => {
    return <ContentsSiteIntroduce />;
};

export default Page;
