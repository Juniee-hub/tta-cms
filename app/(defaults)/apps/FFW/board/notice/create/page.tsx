import BoardNoticeDetail from '@/components/new_cms_page/ffw/Board/BoardNotice/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 게시판 관리',
};

const Page = () => {
    return <BoardNoticeDetail />;
};

export default Page;
