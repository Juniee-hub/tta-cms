import ManageCurrentSituationDetail from '@/components/new_cms_page/bpt/ManageCurrentSituation/detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 사업 참가자 현황',
};

const page = () => {
    return <ManageCurrentSituationDetail />;
};

export default page;
