import RoadmapStrategyMapList from '@/components/apps/roadmap-strategymap/components-apps-roadmap-strategymap-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT전략 - 로드맵/전략맵 관리',
};

const PermissionsManager = () => {
    return <RoadmapStrategyMapList />;
};

export default PermissionsManager;
