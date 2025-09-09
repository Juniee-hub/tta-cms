import MembersIntroduction from '@/components/new_cms_page/3gpp/Members/Introduction';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP Introduction',
};
const Page = () => {
    return <MembersIntroduction />;
};

export default Page;
