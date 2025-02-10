
import MainBannerListTable from '@/components/apps/mainbannerManager/components-apps-mainbannerManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 메인배너 관리',
};

const MainBannerManagerList = () => {
    return <MainBannerListTable />;
};

export default MainBannerManagerList;
