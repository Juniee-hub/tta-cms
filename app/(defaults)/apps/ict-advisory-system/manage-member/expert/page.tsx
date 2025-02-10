import ExpertListTable from '@/components/apps/ict-advisory-system/manage-member/expert/components-apps-expert-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 전문가',
};

const ExpertList = () => {
    return <ExpertListTable />;
};

export default ExpertList;
