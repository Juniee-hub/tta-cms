import StatisticalManagerListTable from '@/components/apps/ict-advisory-system/statistical-manager/components-statistical-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 통계관리',
};

const StatisticalManagerList = () => {
    return <StatisticalManagerListTable />;
};

export default StatisticalManagerList;
