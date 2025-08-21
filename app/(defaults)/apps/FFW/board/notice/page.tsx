import BoardNotice from '@/components/new_cms_page/ffw/Board/BoardNotice';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 게시판 관리',
};
const Page = () => {
    return <BoardNotice />;
};

export default Page;
