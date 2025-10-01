import TDOC from '@/components/new_cms_page/3gpp/TDOC';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP TDOC Search 키워드',
};
const Page = () => {
    return <TDOC />;
};

export default Page;
