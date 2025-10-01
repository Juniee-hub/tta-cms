import AdminManagement from '@/components/new_cms_page/iso/AdminManagement';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ISO 관리자 회원 관리',
};

const Page = () => {
    return <AdminManagement />;
};

export default Page;
