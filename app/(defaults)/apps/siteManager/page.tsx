import SiteManagerListTable from '@/components/apps/siteManager/components-apps-siteManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 사이트 관리',
};

const SiteManagerList = () => {
    return <SiteManagerListTable />;
};

export default SiteManagerList;
