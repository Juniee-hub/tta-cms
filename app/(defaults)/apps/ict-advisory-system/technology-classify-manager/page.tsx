import TechnologyClassifyManagerListTable from '@/components/apps/ict-advisory-system/technology-classify-manager/components-technology-classify-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Technology Classify Manager List',
};

const TechnologyClassifyManagerList = () => {
    return <TechnologyClassifyManagerListTable />;
};

export default TechnologyClassifyManagerList;
