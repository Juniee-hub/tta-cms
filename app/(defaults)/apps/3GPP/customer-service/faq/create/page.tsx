import CustomerServiceFAQDetail from '@/components/new_cms_page/3gpp/CustomerService/FAQ/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 고객센터 FAQ',
};
const Page = () => {
    return <CustomerServiceFAQDetail />;
};

export default Page;
