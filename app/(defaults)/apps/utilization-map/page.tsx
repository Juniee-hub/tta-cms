import UtilizationMap from '@/components/apps/utilization-map/components-apps-utilization-map-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT전략 - 활용맵 관리',
};

const UtilizationMapList = () => {
    return <UtilizationMap />;
};

export default UtilizationMapList;
