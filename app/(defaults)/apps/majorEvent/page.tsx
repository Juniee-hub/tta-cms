import MajorEventListTable from '@/components/apps/majorEvent/components-apps-majorEvent-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 주요 행사 관리',
};

const MajorEventList = () => {
    return <MajorEventListTable />;
};

export default MajorEventList;
