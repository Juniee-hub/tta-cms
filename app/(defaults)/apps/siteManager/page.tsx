import SiteManagerListTable from '@/components/apps/siteManager/components-apps-siteManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Site Manager List',
};

const SiteManagerList = () => {
    return <SiteManagerListTable />;
};

export default SiteManagerList;
