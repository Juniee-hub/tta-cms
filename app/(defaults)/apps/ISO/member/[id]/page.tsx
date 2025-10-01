import MemberDetail from '@/components/new_cms_page/iso/Member/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ISO 회원 관리',
};

const Page = () => {
    return <MemberDetail />;
};

export default Page;
