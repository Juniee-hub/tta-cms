import AdminMangement from '@/components/new_cms_page/ffw/AdminManagement';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 관리자 관리',
};

const Page = () => {
    return <AdminMangement />;
};

export default Page;
