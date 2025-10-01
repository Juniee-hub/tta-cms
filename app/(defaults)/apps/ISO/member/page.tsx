import { MemberList } from '@/components/new_cms_page/iso';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ISO 회원 관리',
};

const Page = () => {
    return <MemberList />;
};

export default Page;
