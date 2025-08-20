import OrganizationDetail from '@/components/new_cms_page/ffw/Organization/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FFW 기구명 관리',
};

const Page = () => {
    return <OrganizationDetail />;
};

export default Page;
