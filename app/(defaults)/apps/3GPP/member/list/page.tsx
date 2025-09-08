import MemberList from '@/components/new_cms_page/3gpp/Member/List';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 회원 관리',
};

const Page = () => {
    return <MemberList />;
};

export default Page;
