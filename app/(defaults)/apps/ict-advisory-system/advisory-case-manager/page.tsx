import AdvisoryCaseManagerListTable from '@/components/apps/ict-advisory-system/advisory-case-manager/components-advisory-case-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Announcement List',
};

const AdvisoryCaseManagerList = () => {
    return <AdvisoryCaseManagerListTable />;
};

export default AdvisoryCaseManagerList;
