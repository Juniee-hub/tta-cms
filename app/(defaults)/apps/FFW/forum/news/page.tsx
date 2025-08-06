import { ForumNews } from '@/components/new_cms_page/ffw/Forum/ForumNews';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 포럼소식',
};

const Page = () => {
    return <ForumNews />;
};

export default Page;
