import ManagerListTable from '@/components/apps/ict-advisory-system/manage-member/manager/components-apps-manager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 관리자',
};

const ManagerList = () => {
    return <ManagerListTable />;
};

export default ManagerList;
