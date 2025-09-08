import MemberApproval from '@/components/new_cms_page/3gpp/Member/Approval';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 회원승인 관리',
};
const Page = () => {
    return <MemberApproval />;
};

export default Page;
