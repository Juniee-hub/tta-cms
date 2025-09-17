import NewsDetail from '@/components/new_cms_page/3gpp/NewsNotice/News/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP News'
}
const Page = () => {
    return <NewsDetail />;
};

export default Page;
