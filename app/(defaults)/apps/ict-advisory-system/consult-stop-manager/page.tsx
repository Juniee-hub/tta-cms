import CompanyListTable from '@/components/apps/ict-advisory-system/consult-stop-manager/components-consult-stop-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Company List',
};

const CompanyList = () => {
    return <CompanyListTable />;
};

export default CompanyList;
