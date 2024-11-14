import UtilizationMap from '@/components/apps/utilization-map/components-apps-utilization-map-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Utilization Map List',
};

const UtilizationMapList = () => {
    return <UtilizationMap />;
};

export default UtilizationMapList;
