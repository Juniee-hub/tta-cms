import MemberAffiliationChange from '@/components/new_cms_page/3gpp/Member/AffiliationChange/Approval';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 소속기관변경 관리',
};

const Page = () => {
    return <MemberAffiliationChange />;
};

export default Page;
