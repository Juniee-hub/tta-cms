import AppConsultManagerListTable from '@/components/apps/ict-advisory-system/app-consult-manager/components-app-consult-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 신청자문관리',
};

const AppConsultManagerList = () => {
    return <AppConsultManagerListTable />;
};

export default AppConsultManagerList;
