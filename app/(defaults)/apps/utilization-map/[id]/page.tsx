import UtilizationMapDetail from '@/components/apps/utilization-map/details/details';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT전략 - 활용맵 관리',
};

const UtilizationMapDetailPage = ({ params }: { params: { id: string } }) => {
    return <UtilizationMapDetail params={params} />;
};

export default UtilizationMapDetailPage;
