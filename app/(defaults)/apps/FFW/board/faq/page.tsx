import BoardFAQ from '@/components/new_cms_page/ffw/Board/BoardFAQ';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 게시판 관리',
};

const Page = () => {
    return <BoardFAQ />;
};

export default Page;
