import PermissionsManagerListTable from '@/components/apps/permissionsManager/components-apps-PermissionsManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Permissions Manager List',
};

const PermissionsManagerList = () => {
    return <PermissionsManagerListTable />;
};

export default PermissionsManagerList;
