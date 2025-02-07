
import MainBannerListTable from '@/components/apps/mainbannerManager/components-apps-mainbannerManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'TTA CMS',
};

const MainBannerManagerList = () => {
    return <MainBannerListTable />;
};

export default MainBannerManagerList;
