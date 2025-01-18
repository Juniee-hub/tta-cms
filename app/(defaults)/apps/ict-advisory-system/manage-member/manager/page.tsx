import ManagerListTable from '@/components/apps/ict-advisory-system/manage-member/manager/components-apps-manager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Manager List',
};

const ManagerList = () => {
    return <ManagerListTable />;
};

export default ManagerList;
