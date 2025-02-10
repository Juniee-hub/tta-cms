import PermissionsManagerListTable from '@/components/apps/permissionsManager/components-apps-PermissionsManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 권한 관리',
};

const PermissionsManagerList = () => {
    return <PermissionsManagerListTable />;
};

export default PermissionsManagerList;
