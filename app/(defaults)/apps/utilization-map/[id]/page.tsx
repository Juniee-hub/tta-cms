import UtilizationMapDetail from '@/components/apps/utilization-map/details/details';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Utilization Map List',
};

const UtilizationMapDetailPage = ({ params }: { params: { id: string } }) => {
    return <UtilizationMapDetail params={params} />;
};

export default UtilizationMapDetailPage;
