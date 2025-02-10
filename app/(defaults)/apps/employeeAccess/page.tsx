import EmployeeAccessListTable from '@/components/apps/employeeAccess/components-apps-EmployeeAccessr-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 직원 권한 관리',
};

const EmployeeAccessList = () => {
    return <EmployeeAccessListTable />;
};

export default EmployeeAccessList;
