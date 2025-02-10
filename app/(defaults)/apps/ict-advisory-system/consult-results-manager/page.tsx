import AppConsultResultManagerListTable from '@/components/apps/ict-advisory-system/consult-results-manager/components-consult-results-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 자문결과관리',
};

const AppConsultResultManagerList = () => {
    return <AppConsultResultManagerListTable />;
};

export default AppConsultResultManagerList;
