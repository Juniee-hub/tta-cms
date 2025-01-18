import AppConsultManagerListTable from '@/components/apps/ict-advisory-system/app-consult-manager/components-app-consult-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'App Consult Manager List',
};

const AppConsultManagerList = () => {
    return <AppConsultManagerListTable />;
};

export default AppConsultManagerList;
