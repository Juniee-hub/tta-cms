import ForumNewsDetail from '@/components/new_cms_page/ffw/Forum/ForumNews/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 포럼소식',
};

const Page = () => {
    return <ForumNewsDetail />;
};

export default Page;
