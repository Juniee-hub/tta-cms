import RoadmapStrategyMapList from '@/components/apps/roadmap-strategymap/components-apps-roadmap-strategymap-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Roadmap Strategymap Manager List',
};

const PermissionsManager = () => {
    return <RoadmapStrategyMapList />;
};

export default PermissionsManager;
