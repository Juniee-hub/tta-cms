import ComponentsDashboardSales from '@/components/dashboard/components-dashboard-sales';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'TTA CMS',
};

const SalesPage = async () => {
    return <ComponentsDashboardSales />;
};

export default SalesPage;
