import IMofTTA from '@/components/new_cms_page/3gpp/Members/IMofTTA';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP IM of TTA',
};

const Page = () => {
    return <IMofTTA />;
};

export default Page;
