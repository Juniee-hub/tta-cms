import SendEmail from '@/components/new_cms_page/3gpp/FFG/SendEmail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP TTA FFG 메일전송',
};
const Page = () => {
    return <SendEmail />;
};

export default Page;
