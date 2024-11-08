import IPblockManagerListTable from '@/components/apps/IPblockManager/components-apps-IPblockManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'IP Block Manager List',
};

const IPblockManagerList = () => {
    return <IPblockManagerListTable />;
};

export default IPblockManagerList;
