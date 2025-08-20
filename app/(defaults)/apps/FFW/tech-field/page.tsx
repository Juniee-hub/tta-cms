import TechField from '@/components/new_cms_page/ffw/TechField';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 기술분야 관리',
};

const Page = () => {
    return <TechField />;
};

export default Page;
