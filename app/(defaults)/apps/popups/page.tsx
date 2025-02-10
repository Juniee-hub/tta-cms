import PopUpsListTable from '@/components/apps/popups/components-apps-popups-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 팝업 관리',
};

const PopUpsList = () => {
    return <PopUpsListTable />;
};

export default PopUpsList;
