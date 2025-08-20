import TechFieldDetail from '@/components/new_cms_page/ffw/TechField/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 기술분야 관리',
};

const Page = () => {
    return <TechFieldDetail />;
};

export default Page;
