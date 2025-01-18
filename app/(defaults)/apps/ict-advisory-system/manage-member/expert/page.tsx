import ExpertListTable from '@/components/apps/ict-advisory-system/manage-member/expert/components-apps-expert-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Expert List',
};

const ExpertList = () => {
    return <ExpertListTable />;
};

export default ExpertList;
