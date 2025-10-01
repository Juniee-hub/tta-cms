import CommitteeMembers from '@/components/new_cms_page/3gpp/FFG/CommitteeMembers';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP TTA FFG 위원 명단',
};
const Page = () => {
    return <CommitteeMembers />;
};

export default Page;
