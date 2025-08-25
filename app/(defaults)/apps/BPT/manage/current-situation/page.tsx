import ManageCurrentSituation from '@/components/new_cms_page/bpt/ManageCurrentSituation';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 사업 참가자 현황',
};

const Page = () => {
    return <ManageCurrentSituation />;
};

export default Page;
