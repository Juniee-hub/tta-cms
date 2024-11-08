import EmployeeAccessListTable from '@/components/apps/employeeAccess/components-apps-EmployeeAccessr-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Employee Access List',
};

const EmployeeAccessList = () => {
    return <EmployeeAccessListTable />;
};

export default EmployeeAccessList;
