import MainBannerDetail from '@/components/new_cms_page/3gpp/Contents/MainBanner/Detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 메인 배너 관리',
};
const Page = () => {
    return <MainBannerDetail />;
};

export default Page;
