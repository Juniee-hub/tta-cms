import { ForumBoard } from '@/components/new_cms_page/ffw/Forum/ForumBoard';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 포럼관리',
};

const Page = () => {
    return <ForumBoard />;
};

export default Page;
