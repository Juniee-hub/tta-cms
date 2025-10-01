import News from '@/components/new_cms_page/3gpp/NewsNotice/News';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP News'
}
const Page = () => {
    return <News />;
};

export default Page;
