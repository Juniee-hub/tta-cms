import TopManagerListTable from '@/components/apps/topManager/components-apps-TopManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Top Manager List',
};

const TopManagerList = () => {
    return <TopManagerListTable />;
};

export default TopManagerList;
