import DataRoomListTable from '@/components/apps/ict-advisory-system/data-room/components-data-room';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 자료실',
};

const DataRoomList = () => {
    return <DataRoomListTable />;
};

export default DataRoomList;
