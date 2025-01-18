import CompanyListTable from '@/components/apps/ict-advisory-system/company/components-company';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Company List',
};

const CompanyList = () => {
    return <CompanyListTable />;
};

export default CompanyList;
