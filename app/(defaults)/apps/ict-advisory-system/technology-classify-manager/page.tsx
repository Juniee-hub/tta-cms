import TechnologyClassifyManagerListTable from '@/components/apps/ict-advisory-system/technology-classify-manager/components-technology-classify-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 기술분류관리',
};

const TechnologyClassifyManagerList = () => {
    return <TechnologyClassifyManagerListTable />;
};

export default TechnologyClassifyManagerList;
