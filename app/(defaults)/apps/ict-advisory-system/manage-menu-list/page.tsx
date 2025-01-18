import ManageMenuListTable from '@/components/apps/ict-advisory-system/manage-menu-list/components-manage-menu-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Manage Menu List',
};

const ManageMenuList = () => {
    return <ManageMenuListTable />;
};

export default ManageMenuList;
