import MailShipmentHistory from '@/components/new_cms_page/bpt/MailShipmentHistory';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 메일관리',
};

const Page = () => {
    return <MailShipmentHistory />;
};

export default Page;
