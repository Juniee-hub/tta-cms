import CustomerServiceFAQ from '@/components/new_cms_page/3gpp/CustomerService/FAQ';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 고객센터 FAQ',
};
const Page = () => {
    return <CustomerServiceFAQ />;
};

export default Page;
