import MemberOperator from '@/components/new_cms_page/3gpp/Member/Operator';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 운영자 관리',
};

const Page = () => {
    return <MemberOperator />;
};

export default Page;
