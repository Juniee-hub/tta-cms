import ContentsSubscriptionGuide from '@/components/new_cms_page/bpt/ContentsSubscriptionGuide';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 컨텐츠 관리',
};
const Page = () => {
    return <ContentsSubscriptionGuide />;
};

export default Page;
