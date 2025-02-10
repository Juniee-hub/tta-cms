import TopManagerListTable from '@/components/apps/topManager/components-apps-TopManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 최고 매니저 관리',
};

const TopManagerList = () => {
    return <TopManagerListTable />;
};

export default TopManagerList;
