import AppConsultResultManagerListTable from '@/components/apps/ict-advisory-system/consult-results-manager/components-consult-results-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'App Consult Result Manager List',
};

const AppConsultResultManagerList = () => {
    return <AppConsultResultManagerListTable />;
};

export default AppConsultResultManagerList;
