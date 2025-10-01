import CustomerServiceNotice from '@/components/new_cms_page/3gpp/CustomerService/Notice';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 고객센터 공지사항',
};
const Page = () => {
    return <CustomerServiceNotice />;
};

export default Page;
