import ManageMenuListTable from '@/components/apps/ict-advisory-system/manage-menu-list/components-manage-menu-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 메뉴 관리',
};

const ManageMenuList = () => {
    return <ManageMenuListTable />;
};

export default ManageMenuList;
