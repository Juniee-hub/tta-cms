import PopUpsListTable from '@/components/apps/popups/components-apps-popups-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Popups List',
};

const PopUpsList = () => {
    return <PopUpsListTable />;
};

export default PopUpsList;
