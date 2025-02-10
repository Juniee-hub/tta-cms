import RoadmapStrategyMapDetail from '@/components/apps/roadmap-strategymap/details/details';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT전략 - 로드맵/전략맵 관리',
};

const RoadmapStrategyMapDetailPage = ({ params }: { params: { id: string } }) => {
    return <RoadmapStrategyMapDetail params={params} />;
};

export default RoadmapStrategyMapDetailPage;
