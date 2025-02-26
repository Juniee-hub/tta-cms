import ComponentsDashboardSales from '@/components/dashboard/components-dashboard';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'TTA 컨텐츠 관리 시스템',
};

const SalesPage = async () => {
    return <ComponentsDashboardSales />;
};

export default SalesPage;
