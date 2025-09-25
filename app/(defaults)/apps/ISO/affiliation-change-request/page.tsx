import AffiliationChangeRequest from '@/components/new_cms_page/iso/AffiliationChangeRequest';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ISO 소속기관 변경 관리',
};

const Page = () => {
    return <AffiliationChangeRequest />;
};

export default Page;
