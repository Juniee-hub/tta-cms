import Meetings from '@/components/new_cms_page/3gpp/NewsNotice/Meetings';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP Meetings',
};

const Page = () => {
    return <Meetings />;
};

export default Page;
