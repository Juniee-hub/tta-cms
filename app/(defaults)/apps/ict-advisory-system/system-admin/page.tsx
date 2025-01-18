import SystemAdminListTable from '@/components/apps/ict-advisory-system/system-admin/components-system-admin';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'System Admin List',
};

const SystemAdminList = () => {
    return <SystemAdminListTable />;
};

export default SystemAdminList;
