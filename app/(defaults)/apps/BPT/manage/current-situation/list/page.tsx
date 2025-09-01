import ManageCurrentSituationList from '@/components/new_cms_page/bpt/ManageCurrentSituation/List/index';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BPT 사업 참가자 현황',
};

const page = () => {
    return <ManageCurrentSituationList />;
};

export default page;
