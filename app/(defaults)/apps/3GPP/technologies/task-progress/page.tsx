import TechnologiesTaskProgress from '@/components/new_cms_page/3gpp/Technologies/TaskProgress';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP Task Progress',
}

const Page = () => {
    return <TechnologiesTaskProgress />;
};

export default Page;
