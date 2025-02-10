import AdvisoryCaseManagerListTable from '@/components/apps/ict-advisory-system/advisory-case-manager/components-advisory-case-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 자문사례관리',
};

const AdvisoryCaseManagerList = () => {
    return <AdvisoryCaseManagerListTable />;
};

export default AdvisoryCaseManagerList;
