import CustomerServiceNoticeDetail from '@/components/new_cms_page/3gpp/CustomerService/Notice/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 고객센터 공지사항',
};
const Page = () => {
    return <CustomerServiceNoticeDetail />;
};

export default Page;
