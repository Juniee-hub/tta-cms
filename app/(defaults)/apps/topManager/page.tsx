import TopManagerListTable from '@/components/apps/topManager/components-apps-TopManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'TTA 컨텐츠 관리 시스템',
};

const TopManagerList = () => {
    return <TopManagerListTable />;
};

export default TopManagerList;
