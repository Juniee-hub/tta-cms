import BoardLibraryDetail from '@/components/new_cms_page/ffw/Board/BoardLibrary/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 게시판 관리',
};

const Page = () => {
    return <BoardLibraryDetail />;
};

export default Page;
