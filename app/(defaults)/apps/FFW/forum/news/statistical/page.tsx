import ForumNewsStatistical from '@/components/new_cms_page/ffw/Forum/ForumNewsStatistical';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 포럼소식',
};

const Page = () => {
    return <ForumNewsStatistical />;
};

export default Page;
