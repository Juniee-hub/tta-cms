import WorkingProcedure from '@/components/new_cms_page/3gpp/About/WorkingProcedure';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About 3GPP',
};

const Page = () => {
    return <WorkingProcedure />;
};

export default Page;
