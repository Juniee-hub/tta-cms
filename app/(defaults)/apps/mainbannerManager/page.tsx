
import MainBannerListTable from '@/components/apps/mainbannerManager/components-apps-mainbannerManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'TTA 컨텐츠 관리 시스템',
};

const MainBannerManagerList = () => {
    return <MainBannerListTable />;
};

export default MainBannerManagerList;
