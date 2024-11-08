import MajorEventListTable from '@/components/apps/majorEvent/components-apps-majorEvent-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'MajorEvent List',
};

const MajorEventList = () => {
    return <MajorEventListTable />;
};

export default MajorEventList;
