import ForumBoardDetail from '@/components/new_cms_page/ffw/Forum/ForumBoard/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 포럼관리',
};

const Page = () => {
    return <ForumBoardDetail />;
};

export default Page;
