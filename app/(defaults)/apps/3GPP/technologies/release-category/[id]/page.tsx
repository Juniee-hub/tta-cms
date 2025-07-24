import TechnologiesReleaseCategoryDetail from '@/components/new_cms_page/3gpp/Technologies/ReleaseCategory/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP Technology Release Category',
};

const Page = () => {
    return <TechnologiesReleaseCategoryDetail />;
};

export default Page;
