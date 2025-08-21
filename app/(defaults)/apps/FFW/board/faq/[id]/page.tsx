import BoardFAQDetail from '@/components/new_cms_page/ffw/Board/BoardFAQ/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 게시판 관리',
};

const Page = () => {
    return <BoardFAQDetail />;
};

export default Page;
