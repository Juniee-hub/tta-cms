import StatisticalManagerListTable from '@/components/apps/ict-advisory-system/statistical-manager/components-statistical-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Statistical Manager List',
};

const StatisticalManagerList = () => {
    return <StatisticalManagerListTable />;
};

export default StatisticalManagerList;
